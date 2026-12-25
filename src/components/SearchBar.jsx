import { Search, X } from 'lucide-react'
import { MAX_QUERY } from '../lib/search.js'
export default function SearchBar({ query, onChange }) {
  return (
    <section id="search" className="bg-navy px-4 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="font-serif text-3xl sm:text-4xl">Find a company record</h1>
        <p className="mt-2 text-slate-300">Search by registered name, previous name or CIN.</p>
        <div className="relative mt-5">
          <Search aria-hidden className="absolute left-4 top-4 text-slate-500" size={20} />
          <input aria-label="Company name or CIN" value={query} maxLength={MAX_QUERY}
            onChange={e => onChange(e.target.value)} placeholder="Company name or CIN"
            className="w-full rounded-lg bg-white py-4 pl-12 pr-12 text-slate-900" />
          {query && <button aria-label="Clear search" onClick={() => onChange('')} className="absolute right-3 top-3 p-1 text-slate-600"><X /></button>}
        </div>
        {query.length >= MAX_QUERY && <p role="status" className="mt-2 text-sm">Search is limited to {MAX_QUERY} characters.</p>}
      </div>
    </section>
  )
}
