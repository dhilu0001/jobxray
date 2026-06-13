import { useState, useMemo } from 'react'
import JobCard from './JobCard'
import { buildNativeUrls } from '../utils/queryBuilder'
import { BOARDS } from '../constants'

function SkeletonCard({ delay = 0 }) {
  return (
    <div className="job-card" style={{ pointerEvents: 'none', animationDelay: `${delay}ms` }}>
      <div style={{ display: 'flex', gap: 7, marginBottom: 12 }}><div className="sk" style={{ width: 72, height: 19 }} /></div>
      <div className="sk" style={{ width: '60%', height: 17, marginBottom: 7 }} />
      <div className="sk" style={{ width: '36%', height: 13, marginBottom: 14 }} />
      <div className="sk" style={{ width: '100%', height: 12, marginBottom: 5 }} />
      <div className="sk" style={{ width: '78%', height: 12, marginBottom: 14 }} />
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <div className="sk" style={{ width: 70, height: 30, borderRadius: 8 }} />
      </div>
    </div>
  )
}

const TABS = [
  ['all',          'All'],
  ['saved',        'Saved'],
  ['applied',      'Applied'],
  ['interviewing', 'Interviewing'],
  ['viewed',       'Viewed'],
]

export default function ResultsPanel({ results, loading, error, meta, statuses, onStatusChange, onPrev, onNext, moreLoading, noMore, page, totalPages, onDemo, profile, boards, totalCount }) {
  const [tab, setTab] = useState('all')

  const nativeLinks = buildNativeUrls(profile || {}, boards || [])

  const counts = useMemo(() => ({
    saved:        (results || []).filter(r => statuses[r.link] === 'saved').length,
    applied:      (results || []).filter(r => statuses[r.link] === 'applied').length,
    viewed:       (results || []).filter(r => statuses[r.link] === 'viewed').length,
    interviewing: (results || []).filter(r => statuses[r.link] === 'interviewing').length,
    gone:         (results || []).filter(r => statuses[r.link] === 'gone').length,
  }), [results, statuses])

  const visible = useMemo(() =>
    (results || []).filter(r => statuses[r.link] !== 'gone')
  , [results, statuses])

  const filtered = useMemo(() => {
    if (!results) return null
    if (tab === 'all') return visible
    return visible.filter(r => statuses[r.link] === tab)
  }, [results, tab, statuses, visible])

  if (loading) return (
    <main className="results-panel">
      <div className="results-grid">
        {[0, 1, 2, 3, 4, 5].map(i => <SkeletonCard key={i} delay={i * 55} />)}
      </div>
    </main>
  )

  if (error) return (
    <main className="results-panel">
      <div className="state-center">
        <div className="state-icon" style={{ background: 'var(--danger-bg)' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" />
          </svg>
        </div>
        <div className="state-title">Search failed</div>
        <div className="state-body">{error}</div>
      </div>
    </main>
  )

  if (!results) return (
    <main className="results-panel">
      <div className="state-center">
        <div className="state-icon" style={{ background: 'var(--accent-soft)', border: '1px solid var(--accent-line)' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
          </svg>
        </div>
        <div className="state-title">Set your criteria, then search.</div>
        <div className="state-body">
          Pick your role, skills, job type and boards — JobXray builds the X-Ray boolean query automatically.
        </div>
        <button className="demo-btn" onClick={onDemo}>Preview with demo results</button>
      </div>
    </main>
  )

  return (
    <main className="results-panel">
      <div className="results-meta">
        <span className="results-count">{totalCount} result{totalCount !== 1 ? 's' : ''}</span>
        {meta?.time && <span className="results-time">· {meta.time}</span>}
        <div style={{ flex: 1 }} />
        {meta?.query && <span className="query-pill" title={meta.query}>{meta.query}</span>}
      </div>

      {nativeLinks.length > 0 && (
        <div className="native-links">
          {nativeLinks.map(l => (
            <a key={l.id} href={l.url} target="_blank" rel="noopener" className="native-link"
              style={{ '--nl-color': l.color }}>
              {l.name} →
            </a>
          ))}
        </div>
      )}

      <div className="filter-tabs">
        {TABS.map(([v, l]) => {
          const count = v === 'all' ? visible.length : counts[v]
          return (
            <button key={v} className={`filter-tab${tab === v ? ' on' : ''}`} onClick={() => setTab(v)}>
              {l}{count > 0 && <span className="cnt">{count}</span>}
            </button>
          )
        })}
      </div>

      <div className="results-grid">
        {(filtered || []).map((item, i) => (
          <JobCard key={item.link + i} item={item} idx={i}
            status={statuses[item.link] || null}
            onStatusChange={onStatusChange}
            onDismiss={() => onStatusChange(item.link, 'gone')}
          />
        ))}
        {filtered?.length === 0 && (
          <div className="empty-tab">No jobs in this category yet.</div>
        )}
      </div>

      <div className="pagination">
        <button className="pg-btn" onClick={onPrev} disabled={page === 0}>← Prev</button>
        {noMore && <span className="pg-end">No more results</span>}
        <button className="pg-btn" onClick={onNext} disabled={moreLoading || noMore}>
          {moreLoading ? 'Loading…' : 'Next →'}
        </button>
      </div>
    </main>
  )
}
