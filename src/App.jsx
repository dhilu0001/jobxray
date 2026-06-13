import { useState, useEffect, useCallback } from 'react'
import Sidebar from './components/Sidebar'
import ResultsPanel from './components/ResultsPanel'
import SetupOverlay from './components/SetupOverlay'
import { load, save } from './utils/storage'
import { getQuota, bumpQuota } from './utils/quota'
import { buildQueries } from './utils/queryBuilder'
import { cseSearch } from './utils/search'
import { LS, DEFAULT_PROFILE, DEFAULT_BOARDS, DEMO_RESULTS } from './constants'

const DEFAULT_API_KEY = import.meta.env.VITE_API_KEY ?? ''
const DEFAULT_CX_ID   = import.meta.env.VITE_CX_ID  ?? ''

export default function App() {
  const [theme,    setTheme]    = useState(() => load(LS.THEME, 'light'))
  const [apiKey,   setApiKey]   = useState(() => load(LS.API_KEY, '') || DEFAULT_API_KEY)
  const [cxId,     setCxId]     = useState(() => load(LS.CX_ID, '')   || DEFAULT_CX_ID)
  const [profile,  setProfile]  = useState(() => ({ ...DEFAULT_PROFILE, ...load(LS.PROFILE, {}) }))
  const [boards,   setBoards]   = useState(() => load(LS.BOARDS, DEFAULT_BOARDS))
  const [statuses, setStatuses] = useState(() => {
    const raw = load(LS.STATUSES, {})
    const now = Date.now()
    return Object.fromEntries(Object.entries(raw).filter(([, v]) => !v?._ts || now - v._ts < 90 * 864e5))
  })

  const [showSetup,   setShowSetup]   = useState(() => !load(LS.API_KEY, '') && !DEFAULT_API_KEY)
  const [results,     setResults]     = useState(null)
  const [loading,     setLoading]     = useState(false)
  const [moreLoading, setMoreLoading] = useState(false)
  const [error,       setError]       = useState(null)
  const [meta,        setMeta]        = useState(null)
  const [hasMore,     setHasMore]     = useState(false)
  const [nextStart,   setNextStart]   = useState(11)
  const [activeQuery, setActiveQuery] = useState('')
  const [quota,       setQuota]       = useState(() => getQuota().used)

  useEffect(() => { save(LS.PROFILE,  profile)  }, [profile])
  useEffect(() => { save(LS.BOARDS,   boards)   }, [boards])
  useEffect(() => { save(LS.STATUSES, statuses) }, [statuses])
  useEffect(() => {
    save(LS.THEME, theme)
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const handleStatusChange = useCallback((url, status) => {
    setStatuses(s => {
      const updated = { ...s }
      if (status === null) delete updated[url]
      else updated[url] = status
      return updated
    })
  }, [])

  const doSearch = async () => {
    if (apiKey === 'DEMO') { loadDemo(); return }
    const queries = buildQueries(profile, boards)
    if (!queries.length) { setError('Add a role or at least one skill to search.'); return }

    setLoading(true); setError(null); setResults(null); setHasMore(false)
    setActiveQuery(queries[0])

    try {
      const seen     = new Set()
      const allItems = []
      let total      = 0

      await Promise.all(queries.map(async q => {
        const { items, total: t } = await cseSearch(apiKey, cxId, q, 1)
        total = Math.max(total, t)
        items.forEach(item => {
          if (!seen.has(item.link)) { seen.add(item.link); allItems.push(item) }
        })
      }))

      const q = bumpQuota(queries.length)
      setQuota(q.used)
      setResults(allItems)
      setNextStart(11)
      setHasMore(total > 10 && allItems.length >= 10)
      setMeta({
        time:  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        query: queries[0],
      })
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const doMore = async () => {
    setMoreLoading(true)
    try {
      const { items, total } = await cseSearch(apiKey, cxId, activeQuery, nextStart)
      const seen  = new Set((results || []).map(r => r.link))
      const fresh = items.filter(i => !seen.has(i.link))
      setResults(r => [...(r || []), ...fresh])
      setNextStart(s => s + 10)
      setHasMore(nextStart + 10 <= Math.min(total, 100) && items.length === 10)
      const q = bumpQuota(1)
      setQuota(q.used)
    } catch (e) {
      setError(e.message)
    } finally {
      setMoreLoading(false)
    }
  }

  const loadDemo = () => {
    setResults(DEMO_RESULTS)
    setHasMore(false); setError(null)
    setMeta({
      time:  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      query: 'site:boards.greenhouse.io "Senior React" (contract OR contractor) (remote worldwide OR remote global)',
    })
  }

  const handleSetupDone = (k, c) => {
    setApiKey(k); setCxId(c)
    save(LS.API_KEY, k); save(LS.CX_ID, c)
    setShowSetup(false)
  }

  return (
    <div className="app-root">
      <div className="app-body">
        <Sidebar
          profile={profile}   setProfile={setProfile}
          boards={boards}     setBoards={setBoards}
          onSearch={doSearch} loading={loading}
          hasKey={apiKey}     onOpenSetup={() => setShowSetup(true)}
          quota={quota}       theme={theme}
          onThemeToggle={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
        />
        <ResultsPanel
          results={results}   loading={loading}     error={error}
          meta={meta}         statuses={statuses}   onStatusChange={handleStatusChange}
          onMore={doMore}     hasMore={hasMore}     moreLoading={moreLoading}
          onDemo={loadDemo}   profile={profile}     boards={boards}
        />
      </div>

      {showSetup && <SetupOverlay onDone={handleSetupDone} />}
    </div>
  )
}
