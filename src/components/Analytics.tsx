import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, Legend,
} from 'recharts'

const weekData = [
  { day: 'Seg', duration: 7.3, deep: 2.1, rem: 1.8, score: 78 },
  { day: 'Ter', duration: 6.8, deep: 1.9, rem: 1.5, score: 71 },
  { day: 'Qua', duration: 7.8, deep: 2.5, rem: 2.0, score: 85 },
  { day: 'Qui', duration: 5.9, deep: 1.5, rem: 1.2, score: 62 },
  { day: 'Sex', duration: 8.2, deep: 2.8, rem: 2.2, score: 88 },
  { day: 'Sáb', duration: 9.1, deep: 3.0, rem: 2.5, score: 91 },
  { day: 'Dom', duration: 7.5, deep: 2.3, rem: 1.9, score: 80 },
]

const monthData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  score: 55 + Math.round(Math.sin(i * 0.4) * 15 + Math.random() * 10 + 10),
  duration: 6 + Math.round(Math.sin(i * 0.3) * 1.5 * 10) / 10,
}))

const radarData = [
  { metric: 'Duração', value: 72 },
  { metric: 'Profundidade', value: 80 },
  { metric: 'Regularidade', value: 85 },
  { metric: 'Eficiência', value: 78 },
  { metric: 'REM', value: 74 },
  { metric: 'Latência', value: 65 },
]

const CustomBar = ({ x, y, width, height, payload }: any) => {
  const colors = ['#7c6af5', '#4fd1c5', '#a78bfa']
  const c = payload.score >= 80 ? colors[1] : payload.score >= 70 ? colors[0] : colors[2]
  return <rect x={x} y={y} width={width} height={height} rx={4} fill={c} fillOpacity={0.85} />
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: '#111627', border: '1px solid rgba(120,130,200,0.15)',
      borderRadius: 10, padding: '10px 14px', fontSize: 12,
    }}>
      <div style={{ color: '#6870a0', marginBottom: 6 }}>{label}</div>
      {payload.map((p: any) => (
        <div key={p.dataKey} style={{ color: '#e8eaf6', marginBottom: 2 }}>
          <span style={{ color: p.color }}>{p.name}: </span>
          {typeof p.value === 'number' && p.dataKey === 'duration' ? `${p.value}h` : p.value}
        </div>
      ))}
    </div>
  )
}

type Range = '7d' | '30d'

export default function Analytics() {
  const [range, setRange] = useState<Range>('7d')
  const data = range === '7d' ? weekData : monthData

  const avgScore = Math.round(weekData.reduce((a, d) => a + d.score, 0) / weekData.length)
  const avgDur = (weekData.reduce((a, d) => a + d.duration, 0) / weekData.length).toFixed(1)
  const avgDeep = (weekData.reduce((a, d) => a + d.deep, 0) / weekData.length).toFixed(1)
  const bestDay = weekData.reduce((a, b) => a.score > b.score ? a : b)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {[
          { label: 'Score Médio', value: avgScore, unit: '/100', color: '#7c6af5', sub: '↑ +4 vs semana anterior' },
          { label: 'Duração Média', value: avgDur, unit: 'h', color: '#4fd1c5', sub: 'Meta: 7.5h' },
          { label: 'Sono Profundo Médio', value: avgDeep, unit: 'h', color: '#a78bfa', sub: '~30% do total' },
          { label: 'Melhor Noite', value: bestDay.score, unit: '', color: '#f6a34f', sub: `${bestDay.day} · ${bestDay.duration}h` },
        ].map(m => (
          <div key={m.label} className="metric-card" style={{
            background: '#111627', border: '1px solid rgba(120,130,200,0.1)',
            borderRadius: 16, padding: '18px 16px',
          }}>
            <div style={{ fontSize: 11, color: '#6870a0', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{m.label}</div>
            <div className="font-display" style={{ fontSize: 28, color: m.color, fontWeight: 400, letterSpacing: '-0.5px' }}>
              {m.value}<span style={{ fontSize: 14, color: '#6870a0' }}>{m.unit}</span>
            </div>
            <div style={{ fontSize: 11, color: '#6870a0', marginTop: 6 }}>{m.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Duration + stages bar */}
        <div style={{
          background: '#111627', border: '1px solid rgba(120,130,200,0.1)',
          borderRadius: 20, padding: '22px 20px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h3 className="font-display" style={{ margin: 0, fontSize: 16, fontWeight: 400, color: '#e8eaf6' }}>
              Duração do Sono
            </h3>
            <div style={{ display: 'flex', gap: 4 }}>
              {(['7d', '30d'] as Range[]).map(r => (
                <button key={r} onClick={() => setRange(r)} style={{
                  background: range === r ? 'rgba(124,106,245,0.15)' : 'none',
                  border: `1px solid ${range === r ? 'rgba(124,106,245,0.3)' : 'rgba(120,130,200,0.1)'}`,
                  borderRadius: 8, padding: '4px 10px', fontSize: 11,
                  color: range === r ? '#a78bfa' : '#6870a0', cursor: 'pointer',
                  fontFamily: 'Outfit, sans-serif',
                }}>
                  {r === '7d' ? '7 dias' : '30 dias'}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={range === '7d' ? weekData : monthData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,130,200,0.06)" />
              <XAxis dataKey={range === '7d' ? 'day' : 'day'} tick={{ fill: '#6870a0', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6870a0', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="duration" name="Duração (h)" shape={<CustomBar />} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Score trend */}
        <div style={{
          background: '#111627', border: '1px solid rgba(120,130,200,0.1)',
          borderRadius: 20, padding: '22px 20px',
        }}>
          <h3 className="font-display" style={{ margin: '0 0 18px', fontSize: 16, fontWeight: 400, color: '#e8eaf6' }}>
            Score de Qualidade
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={range === '7d' ? weekData : monthData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="scoreGlow" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#7c6af5" />
                  <stop offset="100%" stopColor="#4fd1c5" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,130,200,0.06)" />
              <XAxis dataKey={range === '7d' ? 'day' : 'day'} tick={{ fill: '#6870a0', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis domain={[40, 100]} tick={{ fill: '#6870a0', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="score" name="Score" stroke="url(#scoreGlow)"
                strokeWidth={2.5} dot={{ fill: '#7c6af5', r: 3, strokeWidth: 0 }}
                activeDot={{ r: 5, fill: '#7c6af5' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 20 }}>
        {/* Stage breakdown this week */}
        <div style={{
          background: '#111627', border: '1px solid rgba(120,130,200,0.1)',
          borderRadius: 20, padding: '22px 20px',
        }}>
          <h3 className="font-display" style={{ margin: '0 0 18px', fontSize: 16, fontWeight: 400, color: '#e8eaf6' }}>
            Composição do Sono por Noite
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weekData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,130,200,0.06)" />
              <XAxis dataKey="day" tick={{ fill: '#6870a0', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6870a0', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#6870a0' }} />
              <Bar dataKey="deep" name="Profundo (h)" fill="#4fd1c5" fillOpacity={0.85} radius={[3, 3, 0, 0]} stackId="a" />
              <Bar dataKey="rem" name="REM (h)" fill="#a78bfa" fillOpacity={0.85} radius={[3, 3, 0, 0]} stackId="a" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Radar */}
        <div style={{
          background: '#111627', border: '1px solid rgba(120,130,200,0.1)',
          borderRadius: 20, padding: '22px 20px',
        }}>
          <h3 className="font-display" style={{ margin: '0 0 8px', fontSize: 16, fontWeight: 400, color: '#e8eaf6' }}>
            Perfil do Sono
          </h3>
          <ResponsiveContainer width="100%" height={190}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(120,130,200,0.12)" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: '#6870a0', fontSize: 9 }} />
              <Radar name="Você" dataKey="value" stroke="#7c6af5" fill="#7c6af5" fillOpacity={0.2} strokeWidth={1.5} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
