import { BOARDS } from '../constants'

export const tavilySearch = async (apiKey, profile, selectedBoardIds, depth = 'basic') => {
  const boards = BOARDS.filter(b => selectedBoardIds.includes(b.id) && !b.urlOnly && !b.rss)
  const includeDomains = boards.map(b => b.site)

  const query = buildNaturalQuery(profile)
  if (!query) throw new Error('Add a role or at least one skill to search.')

  const res = await fetch('https://api.tavily.com/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      api_key: apiKey,
      query,
      include_domains: includeDomains.length ? includeDomains : undefined,
      max_results: 20,
      search_depth: depth,
      ...(profile.freshness != null ? { days: profile.freshness } : {}),
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.message || err?.detail || `Search failed (${res.status})`)
  }

  const data = await res.json()
  const raw = (data?.results || []).map(r => ({
    title:    r.title,
    link:     r.url,
    snippet:  r.content || '',
    postedAt: parsePostedDate(r.content || ''),
  }))

  // Drop category/index pages — only keep actual job listing URLs
  const listings = raw.filter(r => isJobListing(r.link))

  // Max 2 results per company to avoid one employer flooding the list
  const companyCount = {}
  const items = listings.filter(r => {
    const key = companyKey(r.link)
    companyCount[key] = (companyCount[key] || 0) + 1
    return companyCount[key] <= 2
  })

  return { items, query }
}

function buildNaturalQuery(profile) {
  const parts = []

  if (profile.role)           parts.push(profile.role)
  if (profile.skills.length)  parts.push(profile.skills.slice(0, 4).join(' '))

  const jobType = { contract: 'contract OR contractor', fulltime: 'full-time', any: '' }[profile.jobType]
  if (jobType) parts.push(jobType)

  const location = {
    worldwide: 'remote',
    us:        'remote US',
    eu:        'remote Europe',
    india:     'remote India',
    onsite:    '',
  }[profile.location]
  if (location) parts.push(location)

  const level = { junior: 'junior', mid: 'mid-level', senior: 'senior', staff: 'staff principal' }[profile.level]
  if (level && profile.level !== 'any') parts.push(level)

  if (profile.visa)             parts.push('visa sponsorship')
  if (profile.relocation)       parts.push('relocation')
  if (profile.keywords?.trim()) parts.push(profile.keywords.trim())

  const exclude = profile.exclude?.split(',').map(t => t.trim()).filter(Boolean)
  if (exclude?.length) parts.push(exclude.map(t => `-${t}`).join(' '))

  return parts.filter(Boolean).join(' ')
}

function isJobListing(url) {
  try {
    const { hostname, pathname, search } = new URL(url)

    if (hostname.includes('wellfound.com'))
      return /\/jobs\/\d+/.test(pathname)

    if (hostname.includes('lever.co'))
      return /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/.test(pathname)

    if (hostname.includes('greenhouse.io'))
      return /\/jobs\/\d+/.test(pathname) || pathname.includes('embed/job_app')

    if (hostname.includes('indeed.com'))
      return search.includes('jk=') || pathname.includes('/viewjob') || pathname.includes('/rc/clk')

    if (hostname.includes('glassdoor.com'))
      return pathname.includes('/job-listing/')

    if (hostname.includes('myworkdayjobs.com'))
      return pathname.includes('/job/')

    if (hostname.includes('weworkremotely.com'))
      return pathname.startsWith('/remote-jobs/') && !pathname.startsWith('/remote-jobs/categories')

    if (hostname.includes('dice.com'))
      return pathname.includes('/job-detail/')

    if (hostname.includes('reed.co.uk'))
      return /\/jobs\/.+\/\d+/.test(pathname)

    if (hostname.includes('totaljobs.com'))
      return /\/jobs\/.+\/\d+/.test(pathname)

    return true
  } catch { return false }
}

function companyKey(url) {
  try {
    const path = new URL(url).pathname.split('/').filter(Boolean)
    return path[0] || url
  } catch { return url }
}

export const detectBoard = (url = '') => {
  for (const b of BOARDS) if (url.includes(b.site)) return b
  return { name: 'Job', color: '#8A8A85' }
}

export const parseTitle = (raw = '') => {
  for (const sep of [' - ', ' | ', ' at ', ': ']) {
    if (raw.includes(sep)) {
      const [title, ...rest] = raw.split(sep)
      return { title: title.trim(), company: rest[0]?.trim() || '' }
    }
  }
  return { title: raw.trim(), company: '' }
}

export const safeHost = (url) => {
  try { return new URL(url).hostname.replace(/^www\./, '') } catch { return '' }
}

export function parsePostedDate(text) {
  if (!text) return null
  const t = text.toLowerCase()

  if (/just now/.test(t))                                        return 'Just now'
  let m
  if ((m = t.match(/(\d+)\s*min(?:ute)?s?\s*ago/)))             return `${m[1]}m ago`
  if ((m = t.match(/(\d+)\s*(?:hour|hr)s?\s*ago/)))             return `${m[1]}h ago`
  if (/\btoday\b/.test(t))                                       return 'Today'
  if (/\byesterday\b/.test(t))                                   return 'Yesterday'
  if ((m = t.match(/(\d+\+?)\s*days?\s*ago/)))                  return `${m[1]}d ago`
  if ((m = t.match(/(\d+)\s*weeks?\s*ago/)))                    return `${m[1]}w ago`
  if ((m = t.match(/(\d+)\s*months?\s*ago/)))                   return `${m[1]}mo ago`

  const MON = 'jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec'
  if ((m = text.match(new RegExp(`(${MON})[a-z]*\\.?\\s+(\\d{1,2}),?\\s*(\\d{4})`, 'i'))))
    return `${m[1][0].toUpperCase()}${m[1].slice(1).toLowerCase()} ${m[2]}, ${m[3]}`

  if ((m = text.match(/\b(\d{4})-(\d{2})-(\d{2})\b/)))
    return new Date(`${m[1]}-${m[2]}-${m[3]}`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

  return null
}
