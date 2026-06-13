import { useState } from 'react'
import { SKILL_PRESETS } from '../constants'

export default function SkillsInput({ skills, onChange }) {
  const [val, setVal] = useState('')

  const commit = () => {
    const s = val.trim().replace(/,+$/, '')
    if (s && !skills.includes(s)) onChange([...skills, s])
    setVal('')
  }

  return (
    <div>
      {skills.length > 0 && (
        <div className="chips-wrap">
          {skills.map(s => (
            <span key={s} className="s-chip">
              {s}
              <span className="s-chip-x" onClick={() => onChange(skills.filter(x => x !== s))}>
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                  <path d="M1 1l6 6M7 1L1 7" />
                </svg>
              </span>
            </span>
          ))}
        </div>
      )}
      <input
        className="f-input"
        value={val}
        placeholder="Type skill, press Enter…"
        onChange={e => setVal(e.target.value)}
        onKeyDown={e => {
          if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); commit() }
          if (e.key === 'Backspace' && !val && skills.length) onChange(skills.slice(0, -1))
        }}
        onBlur={commit}
      />
      <div className="preset-chips">
        {SKILL_PRESETS.filter(p => !skills.includes(p)).slice(0, 6).map(p => (
          <button key={p} className="preset-chip" onClick={() => onChange([...skills, p])}>{p}</button>
        ))}
      </div>
    </div>
  )
}
