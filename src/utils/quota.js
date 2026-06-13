export const fetchQuota = async (apiKey) => {
  const res = await fetch('https://api.tavily.com/usage', {
    headers: { Authorization: `Bearer ${apiKey}` },
  })
  if (!res.ok) throw new Error(`Usage fetch failed (${res.status})`)
  const data = await res.json()
  return {
    used:  data?.account?.plan_usage ?? 0,
    limit: data?.account?.plan_limit ?? 1000,
  }
}
