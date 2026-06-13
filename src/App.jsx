import { useState, useEffect, useCallback } from 'react'
import Sidebar from './components/Sidebar'
import ResultsPanel from './components/ResultsPanel'
import SetupOverlay from './components/SetupOverlay'
import { load, save } from './utils/storage'
import { fetchQuota } from './utils/quota'
import { tavilySearch } from './utils/search'
import { LS, DEFAULT_PROFILE, DEFAULT_BOARDS, DEMO_RESULTS } from './constants'

const PAGE_SIZE = 12

export default function App() {
  const [theme,    setTheme]    = useState(() => load(LS.THEME, 'light'))
  const [apiKey,   setApiKey]   = useState(() => load(LS.API_KEY, ''))
  const [profile,  setProfile]  = useState(() => ({ ...DEFAULT_PROFILE, ...load(LS.PROFILE, {}) }))
  const [boards,   setBoards]   = useState(() => load(LS.BOARDS, DEFAULT_BOARDS))
  const [statuses, setStatuses] = useState(() => {
    const raw = load(LS.STATUSES, {})
    const now = Date.now()
    return Object.fromEntries(Object.entries(raw).filter(([, v]) => !v?._ts || now - v._ts < 90 * 864e5))
  })

  const [showSetup,   setShowSetup]   = useState(() => !load(LS.API_KEY, ''))
  const [allResults,  setAllResults]  = useState(null)
  const [page,        setPage]        = useState(0)
  const [loading,     setLoading]     = useState(false)
  const [moreLoading, setMoreLoading] = useState(false)
  const [noMore,      setNoMore]      = useState(false)
  const [error,       setError]       = useState(null)
  const [meta,        setMeta]        = useState(null)
  const [quota,       setQuota]       = useState({ used: 0, limit: 1000 })

  useEffect(() => { save(LS.PROFILE,  profile)  }, [profile])
  useEffect(() => { save(LS.BOARDS,   boards)   }, [boards])
  useEffect(() => { save(LS.STATUSES, statuses) }, [statuses])
  useEffect(() => {
    save(LS.THEME, theme)
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const refreshQuota = useCallback(async () => {
    if (!apiKey || apiKey === 'DEMO') return
    try { setQuota(await fetchQuota(apiKey)) } catch { /* non-critical */ }
  }, [apiKey])

  useEffect(() => { refreshQuota() }, [refreshQuota])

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
    if (!profile.role && !profile.skills.length) { setError('Add a role or at least one skill to search.'); return }

    setLoading(true); setError(null); setAllResults(null); setPage(0); setNoMore(false)

    try {
      const { items, query } = await tavilySearch(apiKey, profile, boards, 'basic')
      setAllResults(items)
      refreshQuota()
      setMeta({
        time:  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        query,
      })
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const doNext = async () => {
    const nextPage = page + 1
    const alreadyFetched = allResults && nextPage * PAGE_SIZE < allResults.length

    if (alreadyFetched) {
      setPage(nextPage)
      return
    }

    // Need more results from Tavily
    setMoreLoading(true)
    try {
      const { items } = await tavilySearch(apiKey, profile, boards, 'advanced')
      const seen  = new Set((allResults || []).map(r => r.link))
      const fresh = items.filter(i => !seen.has(i.link))

      if (fresh.length === 0) {
        setNoMore(true)
      } else {
        setAllResults(r => [...(r || []), ...fresh])
        setPage(nextPage)
      }
      refreshQuota()
    } catch (e) {
      setError(e.message)
    } finally {
      setMoreLoading(false)
    }
  }

  const doPrev = () => setPage(p => Math.max(0, p - 1))

  const loadDemo = () => {
    setAllResults(DEMO_RESULTS)
    setPage(0); setNoMore(false); setError(null)
    setMeta({
      time:  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      query: 'Senior React contract remote',
    })
  }

  const handleSetupDone = (k) => {
    setApiKey(k)
    save(LS.API_KEY, k)
    setShowSetup(false)
  }

  const totalPages = allResults ? Math.ceil(allResults.length / PAGE_SIZE) : 0
  const pageResults = allResults
    ? allResults.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)
    : null

  return (
    <div className="app-root">
      <div className="app-body">
        <Sidebar
          profile={profile}   setProfile={setProfile}
          boards={boards}     setBoards={setBoards}
          onSearch={doSearch} loading={loading}
          hasKey={!!apiKey}   onOpenSetup={() => setShowSetup(true)}
          quota={quota.used}  quotaLimit={quota.limit}  theme={theme}
          onThemeToggle={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
        />
        <ResultsPanel
          results={pageResults}   loading={loading}     error={error}
          meta={meta}             statuses={statuses}   onStatusChange={handleStatusChange}
          page={page}             totalPages={totalPages}
          onPrev={doPrev}         onNext={doNext}
          moreLoading={moreLoading} noMore={noMore}
          onDemo={loadDemo}       profile={profile}     boards={boards}
          totalCount={allResults?.length ?? 0}
        />
      </div>

      {showSetup && <SetupOverlay onDone={handleSetupDone} />}
    </div>
  )
}
