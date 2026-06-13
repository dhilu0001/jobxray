import { useState, useMemo } from 'react'
import JobCard from './JobCard'
import { buildLinkedInUrl } from '../utils/queryBuilder'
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
  ['all', 'All'],
  ['saved', 'Saved'],
  ['applied', 'Applied'],
  ['interviewing', 'Interviewing'],
]

export default function ResultsPanel({ results, loading, error, meta, statuses, onStatusChange, onMore, hasMore, moreLoading, onDemo, profile, boards }) {
  const [tab, setTab] = useState('all')

  const showLinkedIn = boards?.some(id => BOARDS.find(b => b.id === id && b.urlOnly))

  const counts = useMemo(() => ({
    saved:        (results || []).filter(r => statuses[r.link] === 'saved').length,
    applied:      (results || []).filter(r => statuses[r.link] === 'applied').length,
    interviewing: (results || []).filter(r => statuses[r.link] === 'interviewing').length,
  }), [results, statuses])

  const filtered = useMemo(() => {
    if (!results) return null
    if (tab === 'all') return results
    return results.filter(r => statuses[r.link] === tab)
  }, [results, tab, statuses])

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
        <span className="results-count">{results.length} result{results.length !== 1 ? 's' : ''}</span>
        {meta?.time && <span className="results-time">· {meta.time}</span>}
        <div style={{ flex: 1 }} />
        {meta?.query && <span className="query-pill" title={meta.query}>{meta.query}</span>}
      </div>

      {showLinkedIn && (
        <div style={{ marginBottom: 14 }}>
          <a href={buildLinkedInUrl(profile)} target="_blank" rel="noopener" className="linkedin-link">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#0A66C2">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            Search LinkedIn jobs →
          </a>
        </div>
      )}

      <div className="filter-tabs">
        {TABS.map(([v, l]) => {
          const count = v === 'all' ? results.length : counts[v]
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
          />
        ))}
        {filtered?.length === 0 && (
          <div className="empty-tab">No jobs in this category yet.</div>
        )}
      </div>

      {hasMore && (
        <div className="load-more">
          <button className="more-btn" onClick={onMore} disabled={moreLoading}>
            {moreLoading ? 'Loading…' : 'Load more results'}
          </button>
        </div>
      )}
    </main>
  )
}
