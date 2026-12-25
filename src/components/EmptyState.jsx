const EXAMPLES = ['Chandika Textiles', 'Everline Foods', 'U91543WB1991PTC100411', 'Chandka Textile']
export default function EmptyState({ noResults, onExample, onReset }) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center">
      <h2 className="font-serif text-xl text-navy">{noResults ? 'No matching companies' : 'Start with a name or CIN'}</h2>
      <p className="mt-2 text-sm">{noResults ? 'Check the spelling, try a previous name or CIN, or remove a filter.' : 'You can also pick a state or status to browse.'}</p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {EXAMPLES.map(e => <button key={e} className="btn break-all" onClick={() => onExample(e)}>{e}</button>)}
        {noResults && <button className="btn" onClick={onReset}>Clear search and filters</button>}
      </div>
    </div>
  )
}
