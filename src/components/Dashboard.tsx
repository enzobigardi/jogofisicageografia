import { useState } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'
import SleepScore from './SleepScore'

const sleepStages = [
  { time: '22:30', stage: 1, label: 'Acordado' },
  { time: '22:45', stage: 0.5, label: 'Sonolento' },
  { time: '23:00', stage: 2, label: 'Leve' },
  { time: '23:30', stage: 3, label: 'Leve' },
  { time: '00:00', stage: 4, label: 'Profundo' },
  { time: '01:00', stage: 4, label: 'Profundo' },
  { time: '02:00', stage: 3, label: 'REM' },
  { time: '02:30', stage: 4, label: 'Profundo' },
  { time: '03:30', stage: 3, label: 'REM' },
  { time: '04:30', stage: 4, label: 'Profundo' },
  { time: '05:00', stage: 3, label: 'REM' },
  { time: '05:30', stage: 2, label: 'Leve' },
  { time: '06:00', stage: 1, label: 'Acordado' },
  { time: '06:30', stage: 0, label: 'Acordou' },
]

const stageColor: Record<number, string> = {
  0: '#f6a34f',
  0.5: '#a8b0d8',
  1: '#a8b0d8',
  2: '#7c6af5',
  3: '#6a5ae0',
  4: '#4fd1c5',
}

const metrics = [
  { label: 'Duração', value: '7h 18m', sub: '+14m vs ontem', icon: '◷', color: '#7c6af5' },
  { label: 'Sono Profundo', value: '2h 42m', sub: '37% do total', icon: '▾', color: '#4fd1c5' },
  { label: 'REM', value: '1h 45m', sub: '24% do total', icon: '◎', color: '#a78bfa' },
  { label: 'Interrupções', value: '2×', sub: '-1 vs média', icon: '≀', color: '#f6a34f' },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  const s = payload[0].value
  const stageLabel = s >= 4 ? 'Sono Profundo' : s >= 3 ? 'REM' : s >= 2 ? 'Sono Leve' : s >= 1 ? 'Acordado' : 'Acordou'
  return (
    <div style={{
      background: '#111627', border: '1px solid rgba(120,130,200,0.15)',
      borderRadius: 10, padding: '8px 14px', fontSize: 12, fontFamily: 'Outfit, sans-serif',
    }}>
      <div style={{ color: '#6870a0', marginBottom: 2 }}>{label}</div>
      <div style={{ color: '#e8eaf6', fontWeight: 500 }}>{stageLabel}</div>
    </div>
  )
}

export default function Dashboard() {
  const [bedtime, setBedtime] = useState('23:00')
  const [wakeTime, setWakeTime] = useState('06:30')

  return (
    <div style={{ display: 'grid', gap: 20, gridTemplateColumns: '1fr 340px' }}>
      {/* Left column */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Sleep stages chart */}
        <div style={{
          background: '#111627',
          border: '1px solid rgba(120,130,200,0.1)',
          borderRadius: 20, padding: '24px 24px 16px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
            <div>
              <h2 className="font-display" style={{ margin: 0, fontSize: 18, fontWeight: 400, color: '#e8eaf6', letterSpacing: '-0.2px' }}>
                Estágios do Sono
              </h2>
              <p style={{ margin: '4px 0 0', fontSize: 12, color: '#6870a0' }}>Última noite · 22:42 → 06:30</p>
            </div>
            <div style={{
              background: 'rgba(124,106,245,0.12)', border: '1px solid rgba(124,106,245,0.2)',
              borderRadius: 8, padding: '4px 10px', fontSize: 12, color: '#a78bfa',
            }}>
              Seg, 17 ago
            </div>
          </div>

          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={sleepStages} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="stageGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c6af5" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#7c6af5" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,130,200,0.06)" />
              <XAxis dataKey="time" tick={{ fill: '#6870a0', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="stage" stroke="#7c6af5" strokeWidth={2}
                fill="url(#stageGrad)" dot={false} activeDot={{ r: 4, fill: '#7c6af5' }} />
            </AreaChart>
          </ResponsiveContainer>

          {/* Stage legend */}
          <div style={{ display: 'flex', gap: 16, marginTop: 16, flexWrap: 'wrap' }}>
            {[
              { label: 'Profundo', color: '#4fd1c5' },
              { label: 'REM', color: '#a78bfa' },
              { label: 'Leve', color: '#7c6af5' },
              { label: 'Acordado', color: '#6870a0' },
            ].map(s => (
              <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#6870a0' }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: s.color }} />
                {s.label}
              </div>
            ))}
          </div>
        </div>

        {/* Metrics row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {metrics.map(m => (
            <div key={m.label} className="metric-card" style={{
              background: '#111627',
              border: '1px solid rgba(120,130,200,0.1)',
              borderRadius: 16, padding: '18px 16px',
            }}>
              <div style={{ fontSize: 18, color: m.color, marginBottom: 10 }}>{m.icon}</div>
              <div className="font-display" style={{ fontSize: 22, fontWeight: 400, color: '#e8eaf6', letterSpacing: '-0.5px' }}>
                {m.value}
              </div>
              <div style={{ fontSize: 11, color: '#6870a0', marginTop: 3 }}>{m.label}</div>
              <div style={{ fontSize: 11, color: m.color, marginTop: 4 }}>{m.sub}</div>
            </div>
          ))}
        </div>

        {/* Sleep goal tonight */}
        <div style={{
          background: '#111627',
          border: '1px solid rgba(120,130,200,0.1)',
          borderRadius: 20, padding: '20px 24px',
        }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 500, color: '#a8b0d8' }}>
            Configurar Sono de Esta Noite
          </h3>
          <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 140 }}>
              <label style={{ fontSize: 11, color: '#6870a0', display: 'block', marginBottom: 6 }}>Hora de dormir</label>
              <input
                type="time" value={bedtime} onChange={e => setBedtime(e.target.value)}
                style={{
                  background: 'rgba(120,130,200,0.08)', border: '1px solid rgba(120,130,200,0.15)',
                  borderRadius: 10, padding: '10px 14px', color: '#e8eaf6', fontSize: 16,
                  fontFamily: 'JetBrains Mono, monospace', width: '100%', outline: 'none',
                }}
              />
            </div>
            <div style={{ flex: 1, minWidth: 140 }}>
              <label style={{ fontSize: 11, color: '#6870a0', display: 'block', marginBottom: 6 }}>Hora de acordar</label>
              <input
                type="time" value={wakeTime} onChange={e => setWakeTime(e.target.value)}
                style={{
                  background: 'rgba(120,130,200,0.08)', border: '1px solid rgba(120,130,200,0.15)',
                  borderRadius: 10, padding: '10px 14px', color: '#e8eaf6', fontSize: 16,
                  fontFamily: 'JetBrains Mono, monospace', width: '100%', outline: 'none',
                }}
              />
            </div>
            <div style={{ paddingTop: 20 }}>
              <div style={{ fontSize: 11, color: '#6870a0', marginBottom: 4 }}>Meta</div>
              <div className="font-display" style={{ fontSize: 22, color: '#4fd1c5', fontWeight: 400 }}>
                {(() => {
                  const [bh, bm] = bedtime.split(':').map(Number)
                  const [wh, wm] = wakeTime.split(':').map(Number)
                  let diff = (wh * 60 + wm) - (bh * 60 + bm)
                  if (diff < 0) diff += 1440
                  return `${Math.floor(diff / 60)}h ${diff % 60}m`
                })()}
              </div>
            </div>
            <div style={{ paddingTop: 20 }}>
              <button style={{
                background: 'linear-gradient(135deg, #7c6af5, #6a5ae0)',
                border: 'none', borderRadius: 12, padding: '11px 22px',
                color: 'white', fontSize: 13, fontWeight: 500, cursor: 'pointer',
                fontFamily: 'Outfit, sans-serif',
                boxShadow: '0 4px 20px rgba(124,106,245,0.3)',
              }}>
                Definir Alarme
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right column */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Score */}
        <div style={{
          background: '#111627',
          border: '1px solid rgba(120,130,200,0.1)',
          borderRadius: 20, padding: '24px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
        }}>
          <h3 style={{ margin: 0, fontSize: 13, color: '#6870a0', fontWeight: 400, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Qualidade do Sono
          </h3>
          <SleepScore score={78} size={140} label="/ 100" />
          <div style={{ textAlign: 'center' }}>
            <div className="font-display" style={{ fontSize: 15, color: '#a78bfa', fontWeight: 400 }}>Boa noite</div>
            <p style={{ margin: '6px 0 0', fontSize: 12, color: '#6870a0', lineHeight: 1.5 }}>
              Você dormiu bem. Seu sono profundo está acima da média.
            </p>
          </div>
          {/* Sub-scores */}
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { label: 'Regularidade', val: 85, color: '#4fd1c5' },
              { label: 'Duração', val: 72, color: '#7c6af5' },
              { label: 'Eficiência', val: 81, color: '#a78bfa' },
            ].map(s => (
              <div key={s.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 5, color: '#a8b0d8' }}>
                  <span>{s.label}</span>
                  <span style={{ fontFamily: 'JetBrains Mono', color: s.color }}>{s.val}</span>
                </div>
                <div style={{ height: 4, background: 'rgba(120,130,200,0.12)', borderRadius: 2 }}>
                  <div style={{ height: '100%', width: `${s.val}%`, background: s.color, borderRadius: 2, transition: 'width 1s ease' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick insights */}
        <div style={{
          background: '#111627',
          border: '1px solid rgba(120,130,200,0.1)',
          borderRadius: 20, padding: '20px',
        }}>
          <h3 style={{ margin: '0 0 14px', fontSize: 13, color: '#6870a0', fontWeight: 400, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Esta Noite
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { icon: '↑', text: 'Sono profundo +8% vs semana', color: '#4fd1c5' },
              { icon: '◎', text: '2 ciclos REM completos', color: '#a78bfa' },
              { icon: '≈', text: 'Freq. cardíaca: 54 bpm', color: '#7c6af5' },
              { icon: '◑', text: 'Melhor hora: 00:00–02:00', color: '#f6a34f' },
            ].map((item, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '8px 10px',
                background: 'rgba(120,130,200,0.04)',
                borderRadius: 10,
                fontSize: 12, color: '#a8b0d8',
              }}>
                <span style={{ color: item.color, width: 16, textAlign: 'center' }}>{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>
        </div>

        {/* Routine reminder */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(124,106,245,0.15), rgba(79,209,197,0.08))',
          border: '1px solid rgba(124,106,245,0.2)',
          borderRadius: 20, padding: '18px 20px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: '#e8eaf6', marginBottom: 4 }}>Rotina Noturna</div>
              <div style={{ fontSize: 11, color: '#6870a0' }}>Começa às 22:00 · 4 etapas</div>
            </div>
            <div style={{ fontSize: 22 }}>🌙</div>
          </div>
          <div style={{ marginTop: 12, height: 4, background: 'rgba(120,130,200,0.12)', borderRadius: 2 }}>
            <div style={{ height: '100%', width: '75%', background: 'linear-gradient(90deg, #7c6af5, #4fd1c5)', borderRadius: 2 }} />
          </div>
          <div style={{ fontSize: 11, color: '#6870a0', marginTop: 6 }}>75% concluída ontem</div>
        </div>
      </div>
    </div>
  )
}
