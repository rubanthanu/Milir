import { ChevronDown } from 'lucide-react'

export function WorkFilter({ categories, active, onChange, count, gallery = false }) {
  const choices = [{ id: '', title: 'All work', count }, ...categories]
  const select = (
    <select aria-label="Filter projects by category" value={active} onChange={event => onChange(event.target.value)}>
      {choices.map(item => (
        <option key={item.id} value={item.id}>{item.title} ({item.count})</option>
      ))}
    </select>
  )
  if (!gallery) return select

  // Keep long lists and smaller screens free of horizontal scrolling.
  const compact = choices.length > 5 || choices.reduce((sum, entry) => sum + entry.title.length, 0) > 72
  return (
    <div className={'work-filter' + (compact ? ' compact' : '')}>
      <div className="work-categories" role="group" aria-label="Filter projects by category">
        {choices.map(({ id, title, count }) => (
          <button key={id} aria-pressed={active === id} onClick={() => onChange(id)}>
            {title} <span>{count}</span>
          </button>
        ))}
      </div>
      <div className="work-select">{select}<ChevronDown size={18} aria-hidden="true"/></div>
    </div>
  )
}
