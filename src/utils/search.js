import { BOARDS } from '../constants'

export const cseSearch = async (apiKey, cxId, query, start = 1) => {
  const url = `https://www.googleapis.com/customsearch/v1?key=${encodeURIComponent(apiKey)}&cx=${encodeURIComponent(cxId)}&q=${encodeURIComponent(query)}&num=10&start=${start}`
  const res  = await fetch(url)
  const data = await res.json()
  if (data.error) throw new Error(data.error.message || `API error ${res.status}`)
  return {
    items: data.items || [],
    total: parseInt(data.searchInformation?.totalResults || '0', 10),
  }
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
