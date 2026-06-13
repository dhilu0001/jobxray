import { detectBoard, parseTitle, safeHost } from '../utils/search'

export default function JobCard({ item, status, onStatusChange, onDismiss, idx }) {
  const board  = detectBoard(item.link)
  const { title, company } = parseTitle(item.title)
  const host   = safeHost(item.link)

  const handleOpen = () => {
    if (!status) onStatusChange(item.link, 'viewed')
    window.open(item.link, '_blank', 'noopener,noreferrer')
  }

  const toggle = (next) =>
    onStatusChange(item.link, status === next ? (status === 'viewed' || !status ? null : 'viewed') : next)

  return (
    <div className={`job-card${status === 'viewed' ? ' is-viewed' : ''}`} style={{ animationDelay: `${idx * 35}ms` }}>

      <div className="card-header">
        <span className="board-badge" style={{ background: board.color }}>{board.name}</span>
        {status && <span className={`status-badge ${status}`}>{status}</span>}
        <div style={{ flex: 1 }} />
        {item.postedAt && <span className="card-posted">{item.postedAt}</span>}
        {host && <span className="card-host">{host}</span>}
        <button className="dismiss-btn" onClick={onDismiss} title="Not available / hide">×</button>
      </div>

      <div className="card-title">{title}</div>
      {company && <div className="card-company">{company}</div>}

      <div className="card-snippet">{item.snippet}</div>

      <div className="card-actions">
        <button
          className={`action-btn${status === 'saved' ? ' active' : ''}`}
          onClick={() => toggle('saved')}
        >
          {status === 'saved' ? '★ Saved' : '☆ Save'}
        </button>
        <button
          className={`action-btn${status === 'applied' ? ' active-green' : ''}`}
          onClick={() => toggle('applied')}
        >
          {status === 'applied' ? '✓ Applied' : 'Applied?'}
        </button>
        <button
          className={`action-btn${status === 'interviewing' ? ' active-purple' : ''}`}
          onClick={() => toggle('interviewing')}
        >
          Interview
        </button>
        <div style={{ flex: 1 }} />
        <button className="apply-btn" onClick={handleOpen}>
          Open
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
        </button>
      </div>
    </div>
  )
}
