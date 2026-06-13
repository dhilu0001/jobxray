import { BOARDS } from '../constants'

export default function BoardSelector({ selected, onChange }) {
  const toggle = id => onChange(
    selected.includes(id) ? selected.filter(x => x !== id) : [...selected, id]
  )

  return (
    <div className="board-chips">
      {BOARDS.map(b => (
        <button
          key={b.id}
          className={`b-chip${selected.includes(b.id) ? ' on' : ''}`}
          onClick={() => toggle(b.id)}
        >
          {b.name}
          {b.rss     && <span className="chip-tag">RSS</span>}
          {b.urlOnly && <span className="chip-tag">↗</span>}
        </button>
      ))}
    </div>
  )
}
