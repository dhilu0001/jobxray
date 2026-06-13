export const BOARDS = [
  { id: 'greenhouse', name: 'Greenhouse', site: 'boards.greenhouse.io',  color: '#17AA00' },
  { id: 'lever',      name: 'Lever',      site: 'jobs.lever.co',         color: '#6E4AF6' },
  { id: 'wellfound',  name: 'Wellfound',  site: 'wellfound.com',         color: '#5A23E8' },
  { id: 'indeed',     name: 'Indeed',     site: 'indeed.com',            color: '#2557A7',  urlOnly: true },
  { id: 'glassdoor',  name: 'Glassdoor',  site: 'glassdoor.com',         color: '#0CAA41',  urlOnly: true },
  { id: 'workday',    name: 'Workday',    site: 'myworkdayjobs.com',     color: '#F85E15' },
  { id: 'linkedin',   name: 'LinkedIn',   site: 'linkedin.com/jobs',     color: '#0A66C2', urlOnly: true },
  { id: 'remoteok',   name: 'RemoteOK',   site: 'remoteok.com',          color: '#000000', rss: true },
  { id: 'weworkremotely', name: 'WWR',   site: 'weworkremotely.com',    color: '#1F7FF5', rss: true },
  { id: 'dice',       name: 'Dice',       site: 'dice.com',              color: '#C8102E' },
  { id: 'reed',       name: 'Reed',       site: 'reed.co.uk',            color: '#E23434' },
  { id: 'totaljobs',  name: 'TotalJobs',  site: 'totaljobs.com',         color: '#005EB8' },
]

export const DEFAULT_BOARDS = ['greenhouse', 'lever', 'wellfound', 'remoteok']

export const SKILL_PRESETS = [
  'React', 'TypeScript', 'Python', 'Node.js', 'Next.js',
  'Vue', 'Go', 'Docker', 'Kubernetes', 'LangChain', 'AWS', 'GraphQL',
]

export const JOB_TYPE_TERMS = {
  contract: ['"contract"', '"contractor"', '"B2B"', '"freelance"'],
  fulltime: ['"full-time"', '"permanent"', '"full time"'],
  any:      [],
}

export const LOCATION_TERMS = {
  worldwide: ['"remote worldwide"', '"remote global"', '"anywhere"', 'remote'],
  us:        ['"remote US"', '"remote United States"', '"US remote"'],
  eu:        ['"remote Europe"', '"remote EU"', '"EU remote"'],
  india:     ['"remote India"', '"work from India"'],
  onsite:    [],
}

export const LEVEL_TERMS = {
  junior: '"junior"',
  mid:    '"mid-level"',
  senior: '("senior" OR "sr.")',
  staff:  '("staff" OR "principal")',
  lead:   '("lead" OR "engineering manager")',
}

export const LS = {
  API_KEY:  'jx_api_key',
  CX_ID:    'jx_cx_id',
  PROFILE:  'jx_profile',
  BOARDS:   'jx_boards',
  STATUSES: 'jx_statuses',
  THEME:    'jx_theme',
  QUOTA:    'jx_quota',
}

export const DEFAULT_PROFILE = {
  role: '', skills: [], jobType: 'contract',
  location: 'worldwide', level: 'senior',
  visa: false, relocation: false, keywords: '', exclude: '',
  freshness: 7,
}

export const DEMO_RESULTS = [
  { link: 'https://boards.greenhouse.io/stripe/jobs/senior-react', title: 'Senior React Engineer - Stripe', snippet: 'Build next-gen payment UIs. Strong TypeScript and React. Remote worldwide. Contract or full-time. Visa sponsorship available. $130–160k.' },
  { link: 'https://jobs.lever.co/notion/frontend-engineer', title: 'Frontend Engineer | Notion - Remote', snippet: 'Help build the tool millions rely on. React, TypeScript, Next.js. Remote-first. Equity + competitive salary. Visa sponsorship for exceptional candidates.' },
  { link: 'https://wellfound.com/jobs/ai-engineer-langchain', title: 'AI Engineer (LangChain / RAG) - YC-Backed Startup', snippet: 'Series A AI startup. Build agentic pipelines using LangChain, LangGraph, RAG. Remote worldwide. Contract B2B welcome. $120–180k or equivalent.' },
  { link: 'https://remoteok.com/remote-jobs/senior-fullstack', title: 'Senior Full Stack Engineer - RemoteOK', snippet: 'Fast-growing SaaS. React + Node.js + Python. 100% remote, contractor-friendly. Deel or equivalent. 5+ years experience. Async-first team.' },
  { link: 'https://boards.greenhouse.io/openai/ai-research-engineer', title: 'AI Research Engineer - OpenAI', snippet: 'Work on frontier models. Python, PyTorch, distributed systems. Remote worldwide considered. H1B sponsorship available. Competitive total compensation.' },
  { link: 'https://jobs.lever.co/figma/senior-frontend', title: 'Senior Frontend Engineer - Figma | Remote', snippet: 'Shape the future of design tools. Deep React and WebGL expertise. Remote global. Full-time or long-term contract. Relocation support offered.' },
]
