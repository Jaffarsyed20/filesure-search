import { Download, RotateCcw } from 'lucide-react'
export default function FilterPanel({ companies, state, status, setState, setStatus, reset, active, count, onDownload }) {
  const select = (label, key, value, set) => (
    <label className="text-sm font-medium">{label}
      <select className="control mt-1 block w-full" value={value} onChange={e => set(e.target.value)}>
        <option value="">All</option>
        {[...new Set(companies.map(c => c[key]))].sort().map(v => <option key={v}>{v}</option>)}
      </select>
    </label>
  )
  return (
    <div className="mb-5">
      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        {select('State', 'state', state, setState)}
        {select('Status', 'status', status, setStatus)}
        <button className="btn justify-center" onClick={reset} disabled={!active}><RotateCcw size={16} aria-hidden />Reset search and filters</button>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p role="status" className="font-medium">{count} {count === 1 ? 'company' : 'companies'}</p>
        <button className="btn" onClick={onDownload} disabled={!count}><Download size={16} aria-hidden />Download CSV</button>
      </div>
    </div>
  )
}
