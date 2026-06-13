import { load, save } from './storage'
import { LS } from '../constants'

export const getQuota = () => {
  const today = new Date().toDateString()
  const q = load(LS.QUOTA, { date: '', used: 0 })
  if (q.date !== today) return { date: today, used: 0 }
  return q
}

export const bumpQuota = (n = 1) => {
  const q = getQuota()
  const updated = { ...q, used: q.used + n }
  save(LS.QUOTA, updated)
  return updated
}
