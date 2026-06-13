import { useState } from 'react'
import { load } from '../utils/storage'
import { LS } from '../constants'

export default function SetupOverlay({ onDone }) {
  const [apiKey, setApiKey] = useState(() => load(LS.API_KEY, ''))
  const [err,    setErr]    = useState('')

  const submit = () => {
    if (!apiKey.trim()) { setErr('API key is required.'); return }
    onDone(apiKey.trim())
  }

  return (
    <div className="overlay">
      <div className="setup-card">
        <div className="setup-brand">
          <div className="sb-mark">X</div>
          <span className="sb-wordmark">jobxray<span>.</span></span>
        </div>
        <p className="setup-desc">
          X-Ray boolean search across Greenhouse, Lever, Wellfound and more.
          Your key stays in your browser only — never sent to any server.
        </p>

        <div className="step-list">
          <div className="step">
            <div className="step-num">1</div>
            <div className="step-body">
              <strong>Get a Tavily API key</strong><br />
              <a href="https://app.tavily.com/" target="_blank" rel="noopener">
                app.tavily.com →
              </a>{' '}
              Sign up free — <strong>1000 searches/month</strong> on the free tier.
            </div>
          </div>
          <div className="step">
            <div className="step-num">2</div>
            <div className="step-body">
              <strong>Paste your key below</strong><br />
              It's saved to your browser only. You can update it anytime.
            </div>
          </div>
        </div>

        <div className="setup-fields">
          <div className="field-grp">
            <span className="field-lbl">Tavily API Key</span>
            <input
              className="f-input"
              type="password"
              placeholder="tvly-…"
              value={apiKey}
              onChange={e => { setApiKey(e.target.value); setErr('') }}
              onKeyDown={e => e.key === 'Enter' && submit()}
              autoFocus
            />
          </div>

          {err && <div className="setup-error">{err}</div>}

          <button className="search-btn" onClick={submit}>Get started →</button>
          <button className="setup-demo" onClick={() => onDone('DEMO')}>
            Try with demo results first
          </button>
        </div>
      </div>
    </div>
  )
}
