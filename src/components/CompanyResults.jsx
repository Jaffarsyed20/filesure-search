import { useState } from 'react'
import CompanyCard from './CompanyCard.jsx'
// Shows 20 at a time so the page stays fast on phones.
export default function CompanyResults({ results }) {
  const [shown, setShown] = useState(20)
  return <>
    <ul className="space-y-3">{results.slice(0, shown).map(r => <CompanyCard key={r.company.company_number} {...r} />)}</ul>
    {shown < results.length && <button className="btn mx-auto mt-4 flex" onClick={() => setShown(shown + 20)}>Show more</button>}
  </>
}
