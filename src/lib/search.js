export const MAX_QUERY = 100
const SUFFIX = new Set(['private', 'limited'])

// Lowercase, drop punctuation and extra spaces, expand Pvt/Ltd.
export const normalize = s => s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim()
  .replace(/\bpvt\b/g, 'private').replace(/\bltd\b/g, 'limited')

const words = s => s.split(' ').filter(Boolean)

export function createSearcher(companies, Fuse) {
  const index = companies.map(c => ({ c, name: normalize(c.name), old: normalize(c.old_name), cin: c.company_number.toLowerCase() }))
  // Fuse compares single words, so a shared "Private Limited" never makes two companies "similar".
  const vocab = [...new Set(index.flatMap(x => words(`${x.name} ${x.old}`)))]
  const fuse = new Fuse(vocab, { threshold: 0.34, ignoreLocation: true, includeScore: true })

  return function search(raw) {
    const q = normalize(raw.slice(0, MAX_QUERY))
    if (!q) return []
    const compact = q.replace(/ /g, '')
    let tokens = words(q).filter(t => !SUFFIX.has(t))
    if (!tokens.length) tokens = words(q)
    // For each typed word: which dataset words look like it, and how closely (0 = same)?
    const similar = tokens.map(t => {
      const m = new Map(vocab.filter(w => w.startsWith(t)).map(w => [w, 0]))
      if (t.length >= 4 && !/\d/.test(t))
        for (const r of fuse.search(t))
          if (!m.has(r.item) && Math.abs(r.item.length - t.length) <= 2) m.set(r.item, r.score + 0.01)
      return m
    })

    // Lower tier = better: 0 exact, 1 starts with, 2 contains, 3 all words, 4 fuzzy.
    function scoreText(text) {
      if (!text) return null
      if (text === q) return { tier: 0, score: 0, terms: tokens }
      if (text.startsWith(q)) return { tier: 1, score: 0, terms: tokens }
      if (q.length >= 3 && text.includes(q)) return { tier: 2, score: 0, terms: tokens }
      const terms = []; let score = 0
      for (const m of similar) {
        const best = words(text).filter(w => m.has(w)).sort((a, b) => m.get(a) - m.get(b))[0]
        if (!best) return null
        terms.push(best); score += m.get(best)
      }
      return { tier: score === 0 ? 3 : 4, score, terms }
    }

    const results = []
    for (const x of index) {
      // CINs are identifiers: exact or partial only, never "approximately".
      if (compact.length >= 4 && x.cin.includes(compact)) {
        results.push({ company: x.c, tier: x.cin === compact ? 0 : 2, score: 0, field: 'CIN', terms: [compact] })
        continue
      }
      const a = scoreText(x.name), b = scoreText(x.old)
      const useOld = b && (!a || b.tier < a.tier || (b.tier === a.tier && b.score < a.score))
      const m = useOld ? b : a
      if (m) results.push({ company: x.c, ...m, field: useOld ? 'Previous name' : 'Current name' })
    }
    return results.sort((p, r) => p.tier - r.tier || p.score - r.score || p.company.name.localeCompare(r.company.name))
  }
}
