export const COLUMNS = ['company_number','name','old_name','state','incorporated','status','paid_up_capital_inr']

// Reads CSV text one character at a time, so commas inside "quotes" stay in one field.
export function parseCSV(text) {
  const rows = []; let row = [], field = '', quoted = false
  const s = text.replace(/^\uFEFF/, '')
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    if (quoted) {
      if (ch === '"' && s[i + 1] === '"') { field += '"'; i++ }
      else if (ch === '"') quoted = false
      else field += ch
    } else if (ch === '"') quoted = true
    else if (ch === ',') { row.push(field); field = '' }
    else if (ch === '\n') { row.push(field); rows.push(row); row = []; field = '' }
    else if (ch !== '\r') field += ch
  }
  if (field || row.length) { row.push(field); rows.push(row) }
  return rows
}

export function loadCompanies(text) {
  const [header, ...rows] = parseCSV(text)
  if (header?.join() !== COLUMNS.join()) throw new Error('The CSV columns are not the expected seven.')
  const seen = new Set()
  return rows.map((r, i) => {
    const c = Object.fromEntries(COLUMNS.map((k, j) => [k, r[j] ?? '']))
    if (r.length !== 7 || !c.company_number || !c.name || seen.has(c.company_number))
      throw new Error(`Invalid or duplicate record on line ${i + 2}.`)
    seen.add(c.company_number)
    return c
  })
}

const escape = v => /[",\r\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v
export const toCSV = list => [COLUMNS, ...list.map(c => COLUMNS.map(k => c[k]))]
  .map(r => r.map(escape).join(',')).join('\r\n')

export function downloadCSV(list, filtered) {
  const url = URL.createObjectURL(new Blob([toCSV(list)], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `filesure-companies-${filtered ? 'filtered' : 'all'}-${list.length}.csv`
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
