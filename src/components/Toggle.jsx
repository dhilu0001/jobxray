export default function Toggle({ on, onChange, label }) {
  return (
    <label className="tog" onClick={() => onChange(!on)}>
      <div className={`tog-track${on ? ' on' : ''}`}>
        <div className="tog-thumb" />
      </div>
      {label && <span className="tog-lbl">{label}</span>}
    </label>
  )
}
