import { reactive } from 'vue'
import {
  ACCOUNTS,
  MSG,
  checkoutErrors,
  lineBani,
  loginMessage,
  productById,
} from './model.js'
const STATUS_IDS = new Set(['No Run', 'Passed', 'Failed', 'Blocked', 'Not Completed'])

const SESSION_KEY = 'qa-shop-session'
const CARTS_KEY = 'qa-shop-carts'
const BADGES_KEY = 'qa-shop-badges'
const ORDERS_KEY = 'qa-shop-orders'
const SEQ_KEY = 'qa-shop-seq'
const CASES_KEY = 'qa-shop-cases'

function memoryStorage() {
  const map = new Map()
  return {
    getItem: key => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: key => map.delete(key),
  }
}

function storage() {
  try {
    if (typeof localStorage !== 'undefined') {
      const probe = '__qa_shop__'
      localStorage.setItem(probe, '1')
      localStorage.removeItem(probe)
      return localStorage
    }
  } catch {
    /* private mode or a locked storage */
  }
  return memoryStorage()
}

const db = storage()

function readJson(key, fallback) {
  try {
    const raw = db.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  db.setItem(key, JSON.stringify(value))
}

function sanitizeItems(items) {
  if (!Array.isArray(items)) return []
  const out = []
  for (const item of items) {
    if (!item || !productById(item.id)) continue
    const qty = Number(item.qty)
    if (!Number.isInteger(qty) || qty < 1) continue
    out.push({ id: item.id, qty })
  }
  return out
}

export const shop = reactive({
  user: '',
  items: [],
  badge: 0,
  lastOrder: null,
  cases: [],
})

function sumQty() {
  return shop.items.reduce((sum, item) => sum + item.qty, 0)
}

function currentCap() {
  return shop.user === 'buggy_user' ? 6 : 5
}

function targetOf(id) {
  if (shop.user === 'buggy_user' && id === 'pix') return 'caiet'
  return id
}

function applyBadgeFromStore() {
  const badges = readJson(BADGES_KEY, {})
  if (shop.user === 'buggy_user' && Number.isInteger(badges[shop.user])) {
    shop.badge = badges[shop.user]
    return
  }
  shop.badge = sumQty()
}

function persistCart() {
  if (!shop.user) return
  const carts = readJson(CARTS_KEY, {})
  carts[shop.user] = shop.items.map(item => ({ id: item.id, qty: item.qty }))
  writeJson(CARTS_KEY, carts)
  const badges = readJson(BADGES_KEY, {})
  badges[shop.user] = shop.badge
  writeJson(BADGES_KEY, badges)
}

function persistCases() {
  writeJson(CASES_KEY, shop.cases)
}

function loadCases() {
  const raw = readJson(CASES_KEY, [])
  shop.cases = Array.isArray(raw) ? raw.filter(item => item && item.uid) : []
}

function loadUser(username) {
  shop.user = username
  const carts = readJson(CARTS_KEY, {})
  shop.items = sanitizeItems(carts[username])
  applyBadgeFromStore()
  const orders = readJson(ORDERS_KEY, {})
  shop.lastOrder = orders[username] || null
}

export function signIn(username, password) {
  const message = loginMessage(username, password)
  if (message) return message
  const name = String(username).trim()
  writeJson(SESSION_KEY, { username: name })
  loadUser(name)
  return ''
}

export function signOut() {
  if (shop.user) {
    const carts = readJson(CARTS_KEY, {})
    carts[shop.user] = []
    writeJson(CARTS_KEY, carts)
    const badges = readJson(BADGES_KEY, {})
    badges[shop.user] = 0
    writeJson(BADGES_KEY, badges)
  }
  db.removeItem(SESSION_KEY)
  shop.user = ''
  shop.items = []
  shop.badge = 0
  shop.lastOrder = null
}

export function addProduct(id) {
  const target = targetOf(id)
  if (!productById(target)) return false
  const cap = currentCap()
  const line = shop.items.find(item => item.id === target)
  if (line && line.qty >= cap) return false
  if (line) line.qty += 1
  else shop.items.push({ id: target, qty: 1 })
  shop.badge = sumQty()
  persistCart()
  return true
}

export function changeQty(id, delta) {
  const line = shop.items.find(item => item.id === id)
  if (!line) return
  const next = line.qty + delta
  if (next < 1 || next > currentCap()) return
  line.qty = next
  shop.badge = sumQty()
  persistCart()
}

export function removeProduct(id) {
  if (shop.user === 'buggy_user' && id === 'rucsac') return
  if (!shop.items.some(item => item.id === id)) return
  shop.items = shop.items.filter(item => item.id !== id)
  if (shop.user !== 'buggy_user') shop.badge = sumQty()
  persistCart()
}

export function atCap(id) {
  const line = shop.items.find(item => item.id === targetOf(id))
  return !!line && line.qty >= currentCap()
}

export function canIncrease(id) {
  const line = shop.items.find(item => item.id === id)
  return !!line && line.qty < currentCap()
}

export function canDecrease(id) {
  const line = shop.items.find(item => item.id === id)
  return !!line && line.qty > 1
}

export function cartLines() {
  return shop.items.flatMap(item => {
    const product = productById(item.id)
    if (!product) return []
    return [{
      id: product.id,
      name: product.name,
      qty: item.qty,
      unit: product.bani,
      sub: lineBani(shop.user, product.bani, item.qty),
    }]
  })
}

export function cartTotal() {
  return cartLines().reduce((sum, line) => sum + line.sub, 0)
}

function nextOrderId() {
  const current = Number(db.getItem(SEQ_KEY) || '1000')
  const next = Number.isFinite(current) && current >= 1000 ? current + 1 : 1001
  db.setItem(SEQ_KEY, String(next))
  return `QA-${next}`
}

export function placeOrder(form) {
  const errors = checkoutErrors(shop.user, form)
  if (!shop.items.length) errors.form = MSG.emptyCart
  if (Object.keys(errors).length) return { ok: false, errors }
  const lines = cartLines().map(line => ({
    name: line.name,
    qty: line.qty,
    unit: line.unit,
    sub: line.sub,
  }))
  const order = {
    id: nextOrderId(),
    username: shop.user,
    lines,
    total: lines.reduce((sum, line) => sum + line.sub, 0),
  }
  const orders = readJson(ORDERS_KEY, {})
  orders[shop.user] = order
  writeJson(ORDERS_KEY, orders)
  shop.lastOrder = order
  shop.items = []
  shop.badge = 0
  persistCart()
  return { ok: true, errors: {} }
}

function newUid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `tc-${Date.now()}`
}

export function saveCase(draft) {
  const title = String(draft.title || '').trim()
  if (!title) return { ok: false, message: 'Completează titlul.', uid: draft.uid || '' }
  const entry = {
    uid: draft.uid || newUid(),
    id: String(draft.id || '').trim(),
    title,
    priority: String(draft.priority || '1').trim() || '1',
    preconditions: String(draft.preconditions || ''),
    steps: (Array.isArray(draft.steps) ? draft.steps : []).map(step => ({
      action: String(step?.action || ''),
      expected: String(step?.expected || ''),
    })),
    actual: String(draft.actual || ''),
    status: STATUS_IDS.has(draft.status) ? draft.status : 'No Run',
    history: String(draft.history || ''),
    testData: String(draft.testData || ''),
  }
  if (!entry.steps.length) entry.steps = [{ action: '', expected: '' }]
  const index = shop.cases.findIndex(item => item.uid === entry.uid)
  if (index >= 0) shop.cases.splice(index, 1, entry)
  else shop.cases.push(entry)
  persistCases()
  return { ok: true, message: '', uid: entry.uid }
}

export function deleteCase(uid) {
  shop.cases = shop.cases.filter(item => item.uid !== uid)
  persistCases()
}

loadCases()
const session = readJson(SESSION_KEY, null)
if (session && ACCOUNTS.some(account => account.username === session.username)) {
  loadUser(session.username)
}
