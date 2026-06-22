// Signature component of the app: a compact arc (not a full donut) that
// answers the business's single most important question at a glance —
// "of what was booked, how much has actually gone out the door?"
// Used in stat cards, booking rows, and the pendency center so the same
// visual language recurs everywhere a quantity appears.

export default function RadialProgress({ pct = 0, size = 56, stroke = 6, label, sublabel }) {
  const clamped = Math.max(0, Math.min(100, pct))
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const offset = c - (clamped / 100) * c

  const color =
    clamped >= 100 ? '#188A6B' : clamped >= 50 ? '#DD8A2E' : '#D64545'

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#E7E9F0" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.6s ease, stroke 0.3s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-[11px] font-semibold text-ink-900 leading-none">{Math.round(clamped)}%</span>
      </div>
      {(label || sublabel) && (
        <div className="absolute top-full mt-1 text-center w-max">
          {label && <div className="text-[10px] font-medium text-ink-500">{label}</div>}
          {sublabel && <div className="text-[10px] text-ink-400">{sublabel}</div>}
        </div>
      )}
    </div>
  )
}
