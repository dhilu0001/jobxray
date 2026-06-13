import { BOARDS, JOB_TYPE_TERMS, LOCATION_TERMS, LEVEL_TERMS } from '../constants'

export const buildQueries = (profile, selectedBoardIds) => {
  const cseBoards = BOARDS.filter(b => selectedBoardIds.includes(b.id) && !b.urlOnly && !b.rss)
  if (!cseBoards.length && !profile.role && !profile.skills.length) return []

  const skillPart = (() => {
    if (!profile.skills.length) return profile.role ? `"${profile.role}"` : ''
    if (profile.skills.length === 1) return `"${profile.skills[0]}"`
    return `(${profile.skills.slice(0, 4).map(s => `"${s}"`).join(' OR ')})`
  })()

  const rolePart       = profile.role ? `"${profile.role}"` : ''
  const locationTerms  = LOCATION_TERMS[profile.location] || LOCATION_TERMS.worldwide
  const locationPart   = locationTerms.length ? `(${locationTerms.slice(0, 2).join(' OR ')})` : ''
  const jobTypeTerms   = JOB_TYPE_TERMS[profile.jobType] || []
  const jobTypePart    = jobTypeTerms.length ? `(${jobTypeTerms.slice(0, 2).join(' OR ')})` : ''

  const extras = []
  if (profile.visa)                extras.push('"visa sponsorship"')
  if (profile.relocation)          extras.push('"relocation"')
  if (profile.keywords?.trim())    extras.push(profile.keywords.trim())
  if (profile.exclude?.trim())     extras.push(profile.exclude.split(',').map(t => `-"${t.trim()}"`).join(' '))
  if (profile.level && LEVEL_TERMS[profile.level]) extras.push(LEVEL_TERMS[profile.level])

  const queries = []

  if (cseBoards.length) {
    const sitePart = `(${cseBoards.map(b => `site:${b.site}`).join(' OR ')})`
    const primary  = [rolePart || skillPart, jobTypePart, locationPart, ...extras, sitePart].filter(Boolean).join(' ')
    queries.push(primary)

    if (profile.skills.length > 1 && jobTypeTerms.length > 2) {
      const altJobType  = `(${jobTypeTerms.slice(2).join(' OR ')})`
      const secondary   = [skillPart, altJobType, 'remote', sitePart].filter(Boolean).join(' ')
      if (secondary !== primary) queries.push(secondary)
    }
  }

  return queries.filter(Boolean)
}

export const buildNativeUrls = (profile, selectedBoardIds) => {
  const kw  = encodeURIComponent([profile.role, ...profile.skills].filter(Boolean).join(' '))
  const loc  = { worldwide: 'Worldwide', us: 'United States', eu: 'Europe', india: 'India' }[profile.location] || 'Remote'
  const locE = encodeURIComponent(loc)
  const links = []

  if (selectedBoardIds.includes('linkedin'))
    links.push({ id: 'linkedin', name: 'LinkedIn', url: `https://www.linkedin.com/jobs/search/?keywords=${kw}&location=${locE}&f_WT=2`, color: '#0A66C2' })

  if (selectedBoardIds.includes('indeed'))
    links.push({ id: 'indeed', name: 'Indeed', url: `https://www.indeed.com/jobs?q=${kw}&l=Remote&sc=0kf%3Aattr%28DSQF7%29%3B`, color: '#2557A7' })

  if (selectedBoardIds.includes('glassdoor'))
    links.push({ id: 'glassdoor', name: 'Glassdoor', url: `https://www.glassdoor.com/Job/jobs.htm?sc.keyword=${kw}&locT=N&locId=11047`, color: '#0CAA41' })

  return links
}
