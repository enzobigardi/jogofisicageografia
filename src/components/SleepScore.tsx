interface Props {
  score: number
  label?: string
  size?: number
}

export default function SleepScore({ score, label = 'Score', size = 120 }: Props) {
  const r = 38
  const circ = 2 * Math.PI * r
  const filled = circ * (score / 100)
  const offset = circ - filled

  const color = score >= 80 ? '#4fd1c5' : score >= 60 ? '#7c6af5' : '#f6a34f'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <svg width={size} height={size} viewBox="0 0 100 100">
        {/* Track */}
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(120,130,200,0.12)" strokeWidth="8" />
        {/* Fill */}
        <circle
          cx="50" cy="50" r={r} fill="none"
          stroke={color} strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          transform="rotate(-90 50 50)"
          style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)' }}
        />
        {/* Score text */}
        <text x="50" y="46" textAnchor="middle" dominantBaseline="middle"
          fill="#e8eaf6" fontSize="18" fontWeight="600" fontFamily="Fraunces, serif">
          {score}
        </text>
        <text x="50" y="60" textAnchor="middle" dominantBaseline="middle"
          fill="#6870a0" fontSize="8" fontFamily="Outfit, sans-serif">
          {label}
        </text>
      </svg>
    </div>
  )
}
