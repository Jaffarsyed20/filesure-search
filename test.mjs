import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { loadCompanies, toCSV } from './src/lib/csv.js'
import { createSearcher } from './src/lib/search.js'

let Fuse, real = true
try { Fuse = (await import('fuse.js')).default }
catch { real = false; Fuse = class { search() { return [] } } }

const all = loadCompanies(readFileSync('public/companies.csv', 'utf8'))
const search = createSearcher(all, Fuse)
assert.equal(all.length, 600)
assert.equal(all.filter(c => c.old_name).length, 90)
assert.equal(all.filter(c => c.status === 'Active').length, 339)
assert.deepEqual(loadCompanies(toCSV(all)), all)
assert.equal(search('U91543WB1991PTC100411')[0].field, 'CIN')
assert.equal(search('100411')[0].company.company_number, 'U91543WB1991PTC100411')
assert.equal(search('  everline   FOODS pvt. ltd ')[0].field, 'Previous name')
assert.ok(search('Chandika Textiles Private Limited').filter(r => r.tier === 0).length === 3)
assert.equal(search('!!!').length, 0)
assert.equal(search('z'.repeat(5000)).length, 0)
if (real) {
  assert.ok(search('Chandka Textile')[0].company.name.startsWith('Chandika Textiles'))
  assert.ok(search('Chnadika').length > 0)
}
console.log(real ? 'All tests passed' : 'Passed, but fuzzy tests SKIPPED (fuse.js not installed)')
