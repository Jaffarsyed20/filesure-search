import { useEffect, useMemo, useState } from 'react'
import Fuse from 'fuse.js'
import { loadCompanies, downloadCSV } from './lib/csv.js'
import { createSearcher } from './lib/search.js'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import FilterPanel from './components/FilterPanel.jsx'
import CompanyResults from './components/CompanyResults.jsx'
import EmptyState from './components/EmptyState.jsx'

export default function App() {
  const [companies, setCompanies] = useState(null)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [state, setState] = useState('')
  const [status, setStatus] = useState('')

  // Load the CSV once, when the page opens.
  useEffect(() => {
    fetch('/companies.csv')
      .then(r => { if (!r.ok) throw new Error('Could not load companies.csv.'); return r.text() })
      .then(t => setCompanies(loadCompanies(t)))
      .catch(e => setError(e.message))
  }, [])

  const search = useMemo(() => companies && createSearcher(companies, Fuse), [companies])
  // Data flow: query -> search -> state/status filters -> screen and CSV.
  const results = useMemo(() => {
    if (!search) return []
    const base = query.trim() ? search(query) : companies.map(company => ({ company }))
    return base.filter(({ company: c }) => (!state || c.state === state) && (!status || c.status === status))
  }, [search, companies, query, state, status])

  const active = Boolean(query.trim() || state || status)
  const reset = () => { setQuery(''); setState(''); setStatus('') }

  return (
    <div className="min-h-screen">
      <Header />
      <SearchBar query={query} onChange={setQuery} />
      <main className="mx-auto max-w-5xl px-4 py-6">
        {error && <p role="alert" className="text-red-700">{error} Refresh the page to try again.</p>}
        {!error && !companies && <p role="status">Loading companies…</p>}
        {companies && <>
          <FilterPanel companies={companies} state={state} status={status} setState={setState} setStatus={setStatus}
            reset={reset} active={active} count={active ? results.length : companies.length}
            onDownload={() => downloadCSV(active ? results.map(r => r.company) : companies, active)} />
          {!active ? <EmptyState onExample={setQuery} />
            : results.length ? <CompanyResults key={query + state + status} results={results} />
            : <EmptyState noResults onExample={v => { reset(); setQuery(v) }} onReset={reset} />}
        </>}
      </main>
    </div>
  )
}
