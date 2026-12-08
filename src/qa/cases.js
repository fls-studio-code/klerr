export const STATUSES = [
  { id: 'No Run', text: 'Test case-ul nu a fost rulat încă.' },
  { id: 'Passed', text: 'Rezultatul așteptat este identic cu rezultatul primit.' },
  { id: 'Failed', text: 'Rezultatul primit nu este identic cu rezultatul așteptat.' },
  { id: 'Blocked', text: 'Test case-ul nu poate fi executat dintr-o anumită cauză.' },
  { id: 'Not Completed', text: 'Test case-ul a fost început, dar nu a fost dus până la capăt.' },
]

export const exampleCase = {
  id: 'TC-01',
  title: 'Autentificare reușită cu standard_user — se deschide lista de produse',
  priority: '1',
  preconditions: 'Browser deschis. Dacă ești deja autentificat, apasă „Ieșire”. Este deschisă pagina /qa-shop.',
  steps: [
    {
      action: 'Deschide pagina /qa-shop.',
      expected: 'Se văd câmpurile Utilizator și Parolă, butonul „Intră în magazin” și conturile standard_user și buggy_user.',
    },
    {
      action: 'Introdu utilizatorul standard_user.',
      expected: 'Câmpul Utilizator arată standard_user.',
    },
    {
      action: 'Introdu parola parola123.',
      expected: 'Câmpul Parolă conține parola introdusă.',
    },
    {
      action: 'Apasă „Intră în magazin”.',
      expected: 'Se deschide lista de produse. În antet apare standard_user. Nu apare un mesaj de eroare.',
    },
  ],
  actual: 'Lista de produse s-a deschis. Antetul arată standard_user. Nu a apărut un mesaj de eroare.',
  status: 'Passed',
  history: 'Creat de echipa cursului, 08.12.2026. Executat de echipa cursului, 08.12.2026 — Passed.',
  testData: 'Cont: standard_user / parola123. Dovadă: ecranul listei de produse după pasul 4.',
}

export const blankTemplate = `ID:
Titlu:
Prioritate: 1
Precondiții:
Pași:
1. 
   Rezultat așteptat:
Rezultat actual:
Status: No Run
History:
Test data:`

export function blankCase() {
  return {
    uid: '',
    id: '',
    title: '',
    priority: '1',
    preconditions: '',
    steps: [{ action: '', expected: '' }],
    actual: '',
    status: 'No Run',
    history: '',
    testData: '',
  }
}

export function formatCase(tc) {
  const steps = (tc.steps || [])
    .map((s, i) => `${i + 1}. ${s.action}\n   Rezultat așteptat: ${s.expected}`)
    .join('\n')
  return [
    `ID: ${tc.id || ''}`,
    `Titlu: ${tc.title || ''}`,
    `Prioritate: ${tc.priority || ''}`,
    `Precondiții: ${tc.preconditions || ''}`,
    `Pași:\n${steps}`,
    `Rezultat actual: ${tc.actual || ''}`,
    `Status: ${tc.status || ''}`,
    `History: ${tc.history || ''}`,
    `Test data: ${tc.testData || ''}`,
  ].join('\n')
}

function csvCell(value) {
  return `"${String(value ?? '').replace(/"/g, '""')}"`
}

export function casesToCsv(cases) {
  const headers = ['ID', 'Titlu', 'Prioritate', 'Precondiții', 'Pași', 'Rezultat actual', 'Status', 'History', 'Test data']
  const rows = cases.map(tc => [
    tc.id,
    tc.title,
    tc.priority,
    tc.preconditions,
    (tc.steps || []).map((s, i) => `${i + 1}. ${s.action} => ${s.expected}`).join(' | '),
    tc.actual,
    tc.status,
    tc.history,
    tc.testData,
  ])
  const lines = [headers, ...rows].map(cols => cols.map(csvCell).join(','))
  return `\uFEFF${lines.join('\r\n')}`
}
