import { useState } from 'react'

interface Step {
  id: number
  icon: string
  title: string
  duration: number
  desc: string
  done: boolean
  category: 'calm' | 'body' | 'mind' | 'environment'
}

const categoryColors: Record<string, string> = {
  calm: '#4fd1c5',
  body: '#a78bfa',
  mind: '#7c6af5',
  environment: '#f6a34f',
}

const defaultRoutine: Step[] = [
  { id: 1, icon: '📵', title: 'Desligar telas', duration: 60, desc: 'Coloque o celular em modo não-perturbar 1h antes de dormir', done: false, category: 'environment' },
  { id: 2, icon: '🛁', title: 'Banho morno', duration: 15, desc: 'Temperatura morna relaxa os músculos e sinaliza o ciclo circadiano', done: false, category: 'body' },
  { id: 3, icon: '📖', title: 'Leitura tranquila', duration: 20, desc: 'Leitura em papel ou tela com luz âmbar reduz atividade mental', done: false, category: 'mind' },
  { id: 4, icon: '🌡️', title: 'Ajustar ambiente', duration: 5, desc: 'Temperatura ideal: 18–22°C, quarto escuro e silencioso', done: false, category: 'environment' },
  { id: 5, icon: '🧘', title: 'Respiração 4-7-8', duration: 5, desc: 'Inspire 4s, segure 7s, expire 8s. Repita 4 ciclos', done: false, category: 'calm' },
]

const morningRoutine: Step[] = [
  { id: 6, icon: '☀️', title: 'Luz natural', duration: 10, desc: 'Exposição à luz solar pela manhã regula a melatonina', done: false, category: 'environment' },
  { id: 7, icon: '💧', title: 'Hidratação', duration: 2, desc: 'Beba 500ml de água ao acordar para reidratação', done: false, category: 'body' },
  { id: 8, icon: '🚶', title: 'Movimento leve', duration: 10, desc: 'Alongamento ou caminhada leve ativa o metabolismo', done: false, category: 'body' },
  { id: 9, icon: '✍️', title: 'Diário de sonhos', duration: 5, desc: 'Registre o que lembrar ao acordar — consolida memória', done: false, category: 'mind' },
]

type RoutineType = 'noturna' | 'matinal'

export default function Routines() {
  const [activeRoutine, setActiveRoutine] = useState<RoutineType>('noturna')
  const [steps, setSteps] = useState<Step[]>(defaultRoutine)
  const [morSteps, setMorSteps] = useState<Step[]>(morningRoutine)
  const [editing, setEditing] = useState<number | null>(null)
  const [bedtime, setBedtime] = useState('22:00')

  const currentSteps = activeRoutine === 'noturna' ? steps : morSteps
  const setCurrentSteps = activeRoutine === 'noturna' ? setSteps : setMorSteps

  const toggleDone = (id: number) => {
    setCurrentSteps(prev => prev.map(s => s.id === id ? { ...s, done: !s.done } : s))
  }

  const totalMin = currentSteps.reduce((a, s) => a + s.duration, 0)
  const doneCount = currentSteps.filter(s => s.done).length

  const getStartTime = (index: number) => {
    const [h, m] = bedtime.split(':').map(Number)
    let mins = h * 60 + m
    for (let i = 0; i < index; i++) mins -= currentSteps[i].duration
    const hh = Math.floor(((mins % 1440) + 1440) % 1440 / 60)
    const mm = ((mins % 1440) + 1440) % 1440 % 60
    return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20, maxWidth: 960 }}>
      {/* Main */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Toggle */}
        <div style={{
          background: '#111627', borderRadius: 16, padding: 4,
          display: 'inline-flex', gap: 0, alignSelf: 'flex-start',
          border: '1px solid rgba(120,130,200,0.1)',
        }}>
          {(['noturna', 'matinal'] as RoutineType[]).map(r => (
            <button key={r} onClick={() => setActiveRoutine(r)} style={{
              background: activeRoutine === r ? 'linear-gradient(135deg, #7c6af5, #6a5ae0)' : 'none',
              border: 'none', borderRadius: 12, padding: '8px 20px',
              color: activeRoutine === r ? 'white' : '#6870a0',
              fontSize: 13, fontWeight: 500, cursor: 'pointer',
              fontFamily: 'Outfit, sans-serif',
              transition: 'all 0.2s',
              boxShadow: activeRoutine === r ? '0 2px 12px rgba(124,106,245,0.3)' : 'none',
            }}>
              {r === 'noturna' ? '🌙 Noturna' : '☀️ Matinal'}
            </button>
          ))}
        </div>

        {/* Header */}
        <div style={{
          background: '#111627', border: '1px solid rgba(120,130,200,0.1)',
          borderRadius: 20, padding: '20px 22px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div>
            <h2 className="font-display" style={{ margin: 0, fontSize: 20, fontWeight: 400, color: '#e8eaf6' }}>
              Rotina {activeRoutine === 'noturna' ? 'Noturna' : 'Matinal'}
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: 12, color: '#6870a0' }}>
              {totalMin} min total · {doneCount}/{currentSteps.length} etapas concluídas
            </p>
          </div>
          {activeRoutine === 'noturna' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <label style={{ fontSize: 11, color: '#6870a0' }}>Hora de dormir</label>
              <input type="time" value={bedtime} onChange={e => setBedtime(e.target.value)}
                style={{
                  background: 'rgba(120,130,200,0.08)', border: '1px solid rgba(120,130,200,0.15)',
                  borderRadius: 8, padding: '6px 10px', color: '#e8eaf6', fontSize: 13,
                  fontFamily: 'JetBrains Mono, monospace', outline: 'none',
                }}
              />
            </div>
          )}
        </div>

        {/* Progress bar */}
        <div style={{ height: 6, background: 'rgba(120,130,200,0.08)', borderRadius: 4 }}>
          <div style={{
            height: '100%', borderRadius: 4,
            width: `${(doneCount / currentSteps.length) * 100}%`,
            background: 'linear-gradient(90deg, #7c6af5, #4fd1c5)',
            transition: 'width 0.5s ease',
          }} />
        </div>

        {/* Steps */}
        {currentSteps.map((step, i) => (
          <div key={step.id} className="routine-step" onClick={() => toggleDone(step.id)} style={{
            background: step.done ? 'rgba(79,209,197,0.06)' : '#111627',
            border: `1px solid ${step.done ? 'rgba(79,209,197,0.2)' : 'rgba(120,130,200,0.1)'}`,
            borderRadius: 16, padding: '16px 18px',
            display: 'flex', alignItems: 'center', gap: 14,
            cursor: 'pointer',
          }}>
            {/* Step number / check */}
            <div style={{
              width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
              background: step.done ? '#4fd1c5' : 'rgba(120,130,200,0.08)',
              border: `1px solid ${step.done ? '#4fd1c5' : 'rgba(120,130,200,0.15)'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: step.done ? 14 : 12, color: step.done ? '#0a0d1a' : '#6870a0',
              transition: 'all 0.2s',
            }}>
              {step.done ? '✓' : i + 1}
            </div>

            <div style={{ fontSize: 22, flexShrink: 0 }}>{step.icon}</div>

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                <span style={{
                  fontSize: 14, fontWeight: 500,
                  color: step.done ? '#6870a0' : '#e8eaf6',
                  textDecoration: step.done ? 'line-through' : 'none',
                }}>
                  {step.title}
                </span>
                <span style={{
                  background: `${categoryColors[step.category]}18`,
                  color: categoryColors[step.category],
                  fontSize: 10, padding: '2px 8px', borderRadius: 6, fontWeight: 500,
                }}>
                  {step.category}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: 12, color: '#6870a0', lineHeight: 1.4 }}>{step.desc}</p>
            </div>

            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div className="font-mono" style={{ fontSize: 12, color: '#a8b0d8' }}>{getStartTime(i)}</div>
              <div style={{ fontSize: 11, color: '#6870a0', marginTop: 2 }}>{step.duration} min</div>
            </div>
          </div>
        ))}
      </div>

      {/* Sidebar */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Streak */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(124,106,245,0.15), rgba(79,209,197,0.08))',
          border: '1px solid rgba(124,106,245,0.2)',
          borderRadius: 20, padding: '20px',
          textAlign: 'center',
        }}>
          <div className="font-display" style={{ fontSize: 42, color: '#7c6af5', lineHeight: 1 }}>7</div>
          <div style={{ fontSize: 13, color: '#a8b0d8', marginTop: 4 }}>dias consecutivos</div>
          <div style={{ fontSize: 11, color: '#6870a0', marginTop: 4 }}>🔥 Sequência ativa</div>
          <div style={{ marginTop: 14, display: 'flex', justifyContent: 'center', gap: 6 }}>
            {['S','T','Q','Q','S','S','D'].map((d, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 9, color: '#6870a0', marginBottom: 4 }}>{d}</div>
                <div style={{
                  width: 20, height: 20, borderRadius: '50%',
                  background: i < 7 ? 'linear-gradient(135deg, #7c6af5, #4fd1c5)' : 'rgba(120,130,200,0.1)',
                }} />
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div style={{
          background: '#111627', border: '1px solid rgba(120,130,200,0.1)',
          borderRadius: 20, padding: '18px',
        }}>
          <h3 style={{ margin: '0 0 14px', fontSize: 13, color: '#6870a0', fontWeight: 400, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Dica do Sono
          </h3>
          <p style={{ margin: 0, fontSize: 12, color: '#a8b0d8', lineHeight: 1.6 }}>
            A temperatura do corpo cai naturalmente durante o sono. Um banho morno 1–2h antes de dormir acelera esse processo, reduzindo o tempo para adormecer em até <span style={{ color: '#4fd1c5' }}>36%</span>.
          </p>
          <div style={{ marginTop: 10, fontSize: 11, color: '#6870a0' }}>
            Fonte: Sleep Research Society
          </div>
        </div>

        {/* Category legend */}
        <div style={{
          background: '#111627', border: '1px solid rgba(120,130,200,0.1)',
          borderRadius: 20, padding: '18px',
        }}>
          <h3 style={{ margin: '0 0 12px', fontSize: 13, color: '#6870a0', fontWeight: 400, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Categorias
          </h3>
          {Object.entries(categoryColors).map(([cat, col]) => (
            <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontSize: 12, color: '#a8b0d8' }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: col, flexShrink: 0 }} />
              <span style={{ textTransform: 'capitalize' }}>{cat}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
