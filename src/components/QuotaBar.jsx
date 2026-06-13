export default function QuotaBar({ used }) {
  const pct = Math.min((used / 100) * 100, 100)
  const cls  = pct >= 90 ? 'danger' : pct >= 70 ? 'warn' : ''

  return (
    <div className="quota-bar">
      <div className="quota-track">
        <div className={`quota-fill ${cls}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="quota-text">{used}/100 today</span>
    </div>
  )
}
