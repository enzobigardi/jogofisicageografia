import { useMemo } from 'react'

export default function StarField() {
  const stars = useMemo(() => Array.from({ length: 60 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 1.6 + 0.4,
    dur: (Math.random() * 4 + 2).toFixed(1),
    minOp: (Math.random() * 0.15 + 0.05).toFixed(2),
    maxOp: (Math.random() * 0.4 + 0.2).toFixed(2),
  })), [])

  return (
    <div className="stars">
      {stars.map(s => (
        <div
          key={s.id}
          className="star"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            '--d': `${s.dur}s`,
            '--min-op': s.minOp,
            '--max-op': s.maxOp,
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}
