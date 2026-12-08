export const ACCOUNTS = [
  {
    username: 'standard_user',
    password: 'parola123',
    note: 'Referință: magazinul urmează specificația.',
  },
  {
    username: 'buggy_user',
    password: 'parola123',
    note: 'Cont de exersare: compară rezultatul cu specificația și cu standard_user.',
  },
]

export const MSG = {
  loginMissing: 'Completează utilizatorul și parola.',
  loginBad: 'Utilizator sau parolă incorectă.',
  name: 'Scrie prenumele și numele, cu un spațiu între ele.',
  phoneMissing: 'Completează telefonul.',
  phoneBad: 'Telefonul nu are forma cerută. Exemplu: 069123456 sau +37369123456.',
  emailBad: 'Emailul nu are forma cerută. Exemplu: elev@impact.md.',
  address: 'Adresa trebuie să aibă cel puțin 8 caractere.',
  emptyCart: 'Coșul este gol.',
  orderOk: 'Comanda a fost înregistrată.',
  catalogTitle: 'Produse',
}

export const PRODUCTS = [
  { id: 'caiet', name: 'Caiet A5', bani: 4500, blurb: '48 de file, copertă tare, pentru notițe.' },
  { id: 'pix', name: 'Pix gel albastru', bani: 1250, blurb: 'Mină de 0,7 mm, scris moale.' },
  { id: 'rucsac', name: 'Rucsac școlar', bani: 28900, blurb: 'Compartiment pentru un laptop de 15 inch.' },
  { id: 'stickere', name: 'Set de stickere', bani: 1990, blurb: '20 de stickere din vinil, culori mixte.' },
  { id: 'casti', name: 'Căști audio', bani: 14900, blurb: 'Cu fir, mufă de 3,5 mm.' },
  { id: 'sticla', name: 'Sticlă de apă', bani: 6500, blurb: '500 ml, fără BPA.' },
]

export function productById(id) {
  return PRODUCTS.find(p => p.id === id) || null
}

export function formatBani(bani) {
  const abs = Math.abs(Number(bani) || 0)
  const lei = Math.floor(abs / 100)
  const frac = String(abs % 100).padStart(2, '0')
  return `${bani < 0 ? '-' : ''}${lei}.${frac} MDL`
}

export function artKind(user, id) {
  if (user === 'buggy_user' && id === 'stickere') return 'rucsac'
  return id
}

export function lineBani(user, unitBani, qty) {
  const bani = unitBani * qty
  if (user === 'buggy_user' && qty >= 4 && bani % 100 !== 0) {
    return Math.floor(bani / 100) * 100
  }
  return bani
}

export function loginMessage(username, password) {
  if (!String(username || '').trim() || !password) return MSG.loginMissing
  const name = String(username).trim()
  const ok = ACCOUNTS.some(a => a.username === name && a.password === password)
  return ok ? '' : MSG.loginBad
}

export function phoneOk(user, phone) {
  if (/^\+373\d{8}$/.test(phone)) return true
  if (user === 'buggy_user') return /^0\d{7}$/.test(phone)
  return /^0\d{8}$/.test(phone)
}

export function emailOk(email) {
  const parts = String(email || '').split('@')
  if (parts.length !== 2) return false
  const [local, domain] = parts
  if (!local || !domain || /\s/.test(email)) return false
  const dot = domain.lastIndexOf('.')
  if (dot <= 0) return false
  return domain.slice(dot + 1).length >= 2
}

export function checkoutErrors(user, form) {
  const errors = {}
  const name = String(form.name || '').trim()
  const phone = String(form.phone || '').trim()
  const email = String(form.email || '').trim()
  const address = String(form.address || '').trim()
  if (name.length < 3 || !name.includes(' ')) errors.name = MSG.name
  if (!phone) errors.phone = MSG.phoneMissing
  else if (!phoneOk(user, phone)) errors.phone = MSG.phoneBad
  if (!emailOk(email)) errors.email = MSG.emailBad
  if (address.length < 8) errors.address = MSG.address
  return errors
}
