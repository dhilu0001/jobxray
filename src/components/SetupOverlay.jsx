import { useState } from 'react'
import { load, save } from '../utils/storage'
import { LS } from '../constants'

export default function SetupOverlay({ onDone }) {
  const [apiKey, setApiKey] = useState(() => load(LS.API_KEY, ''))
  const [cxId,   setCxId]   = useState(() => load(LS.CX_ID, ''))
  const [err,    setErr]     = useState('')

  const submit = () => {
    if (!apiKey.trim() || !cxId.trim()) { setErr('Both fields are required.'); return }
    save(LS.API_KEY, apiKey.trim())
    save(LS.CX_ID,   cxId.trim())
    onDone(apiKey.trim(), cxId.trim())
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
          Your keys stay in your browser only — never sent anywhere.
        </p>

        <div className="step-list">
          <div className="step">
            <div className="step-num">1</div>
            <div className="step-body">
              <strong>Get a Google API key</strong><br />
              <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener">
                console.cloud.google.com →
              </a>{' '}
              Create a key, then enable the <strong>Custom Search API</strong>.
            </div>
          </div>
          <div className="step">
            <div className="step-num">2</div>
            <div className="step-body">
              <strong>Create a Search Engine</strong><br />
              <a href="https://programmablesearchengine.google.com/" target="_blank" rel="noopener">
                programmablesearchengine.google.com →
              </a>{' '}
              Set it to search <strong>the entire web</strong>. Copy your CX ID.
            </div>
          </div>
        </div>

        <div className="setup-fields">
          <div className="field-grp">
            <span className="field-lbl">Google API Key</span>
            <input className="f-input" type="password" placeholder="AIza…"
              value={apiKey} onChange={e => { setApiKey(e.target.value); setErr('') }} />
          </div>
          <div className="field-grp">
            <span className="field-lbl">Search Engine ID (cx)</span>
            <input className="f-input" placeholder="abc123…"
              value={cxId}
              onChange={e => { setCxId(e.target.value); setErr('') }}
              onKeyDown={e => e.key === 'Enter' && submit()}
            />
          </div>

          {err && <div className="setup-error">{err}</div>}

          <button className="search-btn" onClick={submit}>Get started →</button>
          <button className="setup-demo" onClick={() => onDone('DEMO', 'DEMO')}>
            Try with demo results first
          </button>
        </div>
      </div>
    </div>
  )
}
