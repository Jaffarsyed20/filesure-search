const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
const COLORS = { Active: 'bg-emerald-50 text-emerald-800', Amalgamated: 'bg-blue-50 text-blue-800', 'Strike Off': 'bg-red-50 text-red-800', 'Under Liquidation': 'bg-amber-50 text-amber-900' }
const date = d => new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

// Wraps matched words in <mark>. Search terms are only letters and digits, so they are safe in a RegExp.
function Highlight({ text, terms }) {
  if (!terms?.length) return text
  return text.split(new RegExp(`(${terms.join('|')})`, 'gi')).map((part, i) => i % 2 ? <mark key={i} className="bg-yellow-200">{part}</mark> : part)
}

export default function CompanyCard({ company: c, field, terms }) {
  const item = (label, value) => <div><dt className="text-slate-500">{label}</dt><dd className="font-medium">{value}</dd></div>
  return (
    <li className="rounded-lg border border-slate-200 bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h2 className="font-serif text-lg text-navy"><Highlight text={c.name} terms={field === 'Current name' ? terms : null} /></h2>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${COLORS[c.status] ?? 'bg-slate-100'}`}>{c.status}</span>
      </div>
      {c.old_name && <p className="mt-1 text-sm">Previously: <Highlight text={c.old_name} terms={field === 'Previous name' ? terms : null} /></p>}
      {field && <p className="mt-1 text-xs text-blue-700">Matched on {field === 'CIN' ? field : field.toLowerCase()}</p>}
      <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-4">
        {item('CIN', <span className="break-all"><Highlight text={c.company_number} terms={field === 'CIN' ? terms : null} /></span>)}
        {item('State', c.state)}
        {item('Incorporated', date(c.incorporated))}
        {item('Paid-up capital', rupees.format(Number(c.paid_up_capital_inr)))}
      </dl>
    </li>
  )
}
