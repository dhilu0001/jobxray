import { useState } from 'react'
import Toggle from './Toggle'
import SkillsInput from './SkillsInput'
import BoardSelector from './BoardSelector'
import QuotaBar from './QuotaBar'

const SEG_LOCATIONS = [
  ['worldwide', 'Remote WW'],
  ['us',        'Remote US'],
  ['eu',        'Remote EU'],
  ['india',     'India'],
  ['onsite',    'On-site'],
]

const SEG_LEVELS = [
  ['any',    'Any'],
  ['junior', 'Junior'],
  ['mid',    'Mid'],
  ['senior', 'Senior'],
  ['staff',  'Staff'],
]

export default function Sidebar({ profile, setProfile, boards, setBoards, onSearch, loading, hasKey, onOpenSetup, quota, quotaLimit, theme, onThemeToggle }) {
  const [adv, setAdv] = useState(false)
  const set = (k, v) => setProfile(p => ({ ...p, [k]: v }))

  return (
    <aside className="sidebar">
      <div className="sb-brand">
        <div className="sb-mark">j</div>
        <span className="sb-wordmark">jobxray<span>.</span></span>
        <div style={{ flex: 1 }} />
        <button className="icon-btn" onClick={onThemeToggle} title="Toggle theme">
          {theme === 'dark'
            ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>
            : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
          }
        </button>
      </div>

      <div className="sb-body">

        <div className="sb-section">
          <span className="sb-label">Role / Title</span>
          <input className="f-input" placeholder="e.g. Senior Frontend Engineer"
            value={profile.role} onChange={e => set('role', e.target.value)} />
        </div>

        <div className="sb-section">
          <span className="sb-label">Skills</span>
          <SkillsInput skills={profile.skills} onChange={v => set('skills', v)} />
        </div>

        <div className="sb-section">
          <span className="sb-label">Job Type</span>
          <div className="seg">
            {[['any', 'Any'], ['contract', 'Contract'], ['fulltime', 'Full-time']].map(([v, l]) => (
              <button key={v} className={`seg-btn${profile.jobType === v ? ' on' : ''}`}
                onClick={() => set('jobType', v)}>{l}</button>
            ))}
          </div>
        </div>

        <div className="sb-section">
          <span className="sb-label">Posted</span>
          <div className="seg">
            {[
              [1,   'Today'],
              [7,   'Week'],
              [30,  'Month'],
              [null,'Any'],
            ].map(([v, l]) => (
              <button key={String(v)} className={`seg-btn${profile.freshness === v ? ' on' : ''}`}
                onClick={() => set('freshness', v)}>{l}</button>
            ))}
          </div>
        </div>

        <div className="sb-section">
          <span className="sb-label">Location</span>
          <div className="seg seg-wrap">
            {SEG_LOCATIONS.map(([v, l]) => (
              <button key={v} className={`seg-btn seg-btn-sm${profile.location === v ? ' on' : ''}`}
                onClick={() => set('location', v)}>{l}</button>
            ))}
          </div>
        </div>

        <div className="sb-section">
          <span className="sb-label">Experience Level</span>
          <div className="seg">
            {SEG_LEVELS.map(([v, l]) => (
              <button key={v} className={`seg-btn seg-btn-xs${profile.level === v ? ' on' : ''}`}
                onClick={() => set('level', v)}>{l}</button>
            ))}
          </div>
        </div>

        <div className="sb-section">
          <span className="sb-label">Requirements</span>
          <div className="toggle-group">
            <Toggle on={profile.visa}       onChange={v => set('visa', v)}       label="Visa sponsorship" />
            <Toggle on={profile.relocation} onChange={v => set('relocation', v)} label="Relocation support" />
          </div>
        </div>

        <div className="sb-section">
          <span className="sb-label">Job Boards</span>
          <BoardSelector selected={boards} onChange={setBoards} />
        </div>

        <div className="sb-section">
          <button className="adv-toggle" onClick={() => setAdv(a => !a)}>
            {adv ? '▾' : '▸'} Advanced
          </button>
          {adv && (
            <div className="adv-fields">
              <div className="field-grp">
                <span className="field-lbl">Must include</span>
                <input className="f-input" placeholder='"startup" "seed"'
                  value={profile.keywords || ''} onChange={e => set('keywords', e.target.value)} />
              </div>
              <div className="field-grp">
                <span className="field-lbl">Exclude keywords</span>
                <input className="f-input" placeholder="intern, 10+ years"
                  value={profile.exclude || ''} onChange={e => set('exclude', e.target.value)} />
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Sticky footer — always visible */}
      <div className="sb-footer">
        <button className={`api-pill${hasKey && hasKey !== 'DEMO' ? ' ok' : ' bad'}`} onClick={onOpenSetup}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="7.5" cy="15.5" r="5.5" /><path d="m21 2-9.6 9.6M15.5 7.5l-2 2M16 2l-1.5 1.5 2 2L18 4l-2-2z" />
          </svg>
          {hasKey ? 'Tavily key configured ✓' : 'Configure API key…'}
        </button>

        <QuotaBar used={quota} limit={quotaLimit} />

        <button className="search-btn" onClick={onSearch} disabled={loading}>
          {loading ? (
            <>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" style={{ animation: 'spin 0.8s linear infinite' }}>
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
              Searching…
            </>
          ) : (
            <>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
              </svg>
              Search jobs
            </>
          )}
        </button>
      </div>
    </aside>
  )
}
