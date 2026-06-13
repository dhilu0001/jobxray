import { detectBoard, parseTitle, safeHost } from '../utils/search'

export default function JobCard({ item, status, onStatusChange, idx }) {
  const board   = detectBoard(item.link)
  const { title, company } = parseTitle(item.title)
  const host    = safeHost(item.link)
  const applied = status === 'applied'

  const handleApply = () => {
    onStatusChange(item.link, 'applied')
    window.open(item.link, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className={`job-card${applied ? ' is-applied' : ''}`} style={{ animationDelay: `${idx * 35}ms` }}>

      {/* Header */}
      <div className="card-header">
        <span className="board-badge" style={{ background: board.color }}>{board.name}</span>
        {status && (
          <span className={`status-badge ${status}`}>
            {status === 'applied' && (
              <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            )}
            {status}
          </span>
        )}
        <div style={{ flex: 1 }} />
        {host && <span className="card-host">{host}</span>}
      </div>

      {/* Title */}
      <div className="card-title">{title}</div>
      {company && <div className="card-company">{company}</div>}

      {/* Snippet */}
      <div className="card-snippet">{item.snippet}</div>

      {/* Actions */}
      <div className="card-actions">
        <button
          className={`action-btn${status === 'saved' ? ' active' : ''}`}
          onClick={() => onStatusChange(item.link, status === 'saved' ? null : 'saved')}
        >
          {status === 'saved' ? '★ Saved' : '☆ Save'}
        </button>
        <button
          className={`action-btn${status === 'interviewing' ? ' active-purple' : ''}`}
          onClick={() => onStatusChange(item.link, status === 'interviewing' ? null : 'interviewing')}
        >
          Interview
        </button>
        <div style={{ flex: 1 }} />
        <button className="apply-btn" onClick={handleApply} disabled={applied}>
          {applied ? 'Applied ✓' : (
            <>Apply <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M7 7h10v10" /></svg></>
          )}
        </button>
      </div>
    </div>
  )
}
