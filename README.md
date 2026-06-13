# JobXray

X-Ray boolean search across Greenhouse, Lever, Wellfound, LinkedIn and more — in one dashboard. Bring your own Google API key. Zero backend, zero signup.

---

## What it does

Instead of searching each job board manually, JobXray builds optimised boolean search strings and fires them across multiple ATS platforms simultaneously using the Google Custom Search API.

- Pick your role, skills, job type, location, and experience level
- Click Search — queries run in parallel across selected boards
- Results appear as cards — Save, mark as Interviewing, or Apply in one click
- Applied status persists in your browser (localStorage)

## Setup (2 minutes)

**1. Get a Google API key**
- Go to [console.cloud.google.com](https://console.cloud.google.com/apis/credentials)
- Create an API key and enable the **Custom Search API**

**2. Create a Search Engine**
- Go to [programmablesearchengine.google.com](https://programmablesearchengine.google.com/)
- Create a new engine set to search **the entire web**
- Copy your **Search Engine ID (cx)**

**3. Open the app and enter your keys**
- Open `index.html` in your browser (or visit your GitHub Pages URL)
- Enter your API key and CX ID when prompted — saved to your browser only

## Supported Job Boards

| Board | Method |
|---|---|
| Greenhouse | Google CSE `site:boards.greenhouse.io` |
| Lever | Google CSE `site:jobs.lever.co` |
| Wellfound | Google CSE `site:wellfound.com` |
| Indeed | Google CSE `site:indeed.com` |
| Glassdoor | Google CSE `site:glassdoor.com` |
| Workday | Google CSE `site:myworkdayjobs.com` |
| RemoteOK | RSS (free, no quota used) |
| We Work Remotely | RSS (free, no quota used) |
| LinkedIn | Opens pre-built search URL in new tab |
| Dice, Reed, TotalJobs | Google CSE |

## Filters

- Role / title, Skills (multi-select with presets)
- Job type: Any / Contract / Full-time
- Location: Remote Worldwide / US / EU / India / On-site
- Experience: Junior / Mid / Senior / Staff
- Visa sponsorship & Relocation support toggles
- Advanced: must-include and exclude keywords

## Privacy

Your API key and all data stays in your browser (`localStorage`). No server, no analytics, no tracking. Source is fully open — verify it yourself.

## Quota

Google Custom Search API gives **100 free queries/day**. JobXray shows a live quota bar so you always know where you stand.

## Deploy to GitHub Pages

1. Push to `main`
2. Go to repo **Settings → Pages → Source: main branch → / (root)**
3. Done — auto-deploys on every push

## License

MIT
