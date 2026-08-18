import { useState } from 'react'
import { useGame, COUNTRIES, MISSIONS } from '../game/GameContext'

export default function SetupScreen() {
  const { state, dispatch } = useGame()
  const { setupStep, setupData } = state

  if (setupStep === 'count') return <StepCount />
  if (setupStep === 'names') return <StepNames />
  if (setupStep === 'countries') return <StepCountries />
  if (setupStep === 'cards') return <StepCards />
  if (setupStep === 'missions') return <StepMissions />
  if (setupStep === 'draw') return <StepDraw />
  return null
}

function StepCount() {
  const { state, dispatch } = useGame()
  const { playerCount } = state.setupData
  return (
    <FullScreen title="CONFIGURAR PARTIDA" subtitle="Quantos jogadores participarão?">
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 36 }}>
        {[2, 3, 4, 5].map(n => (
          <button key={n} onClick={() => dispatch({ type: 'SET_PLAYER_COUNT', count: n })}
            style={{
              width: 72, height: 72, borderRadius: 12, fontSize: 28, fontFamily: 'Rajdhani', fontWeight: 700,
              background: playerCount === n ? 'rgba(0,200,130,0.2)' : 'rgba(0,200,130,0.05)',
              border: `2px solid ${playerCount === n ? '#00c882' : 'rgba(0,200,130,0.2)'}`,
              color: playerCount === n ? '#00c882' : 'rgba(208,232,216,0.5)',
              cursor: 'pointer', transition: 'all 0.15s',
            }}>
            {n}
          </button>
        ))}
      </div>
      <PrimaryBtn onClick={() => dispatch({ type: 'CONFIRM_NAMES' } as any)}>
        PRÓXIMO →
      </PrimaryBtn>
    </FullScreen>
  )
}

function StepNames() {
  const { state, dispatch } = useGame()
  const { playerCount, playerNames } = state.setupData
  const [localNames, setLocalNames] = useState<string[]>(
    Array.from({ length: playerCount }, (_, i) => playerNames[i] || '')
  )
  const valid = localNames.slice(0, playerCount).every(n => n.trim().length > 0)

  function save() {
    localNames.forEach((n, i) => dispatch({ type: 'SET_PLAYER_NAME', index: i, name: n.trim() || `Jogador ${i + 1}` }))
    dispatch({ type: 'CONFIRM_NAMES' })
  }

  return (
    <FullScreen title="JOGADORES" subtitle="Insira o nome de cada participante">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32, width: '100%', maxWidth: 380 }}>
        {Array.from({ length: playerCount }, (_, i) => (
          <div key={i}>
            <label style={{ fontSize: 11, color: 'rgba(208,232,216,0.4)', display: 'block', marginBottom: 5, letterSpacing: '0.1em' }}>
              JOGADOR {i + 1}
            </label>
            <input
              value={localNames[i] || ''}
              onChange={e => { const n = [...localNames]; n[i] = e.target.value; setLocalNames(n) }}
              placeholder={`Jogador ${i + 1}`}
              style={{
                width: '100%', padding: '10px 14px',
                background: 'rgba(0,200,130,0.06)', border: '1px solid rgba(0,200,130,0.2)',
                borderRadius: 8, color: '#d0e8d8', fontSize: 15,
                fontFamily: 'IBM Plex Sans', outline: 'none',
              }}
            />
          </div>
        ))}
      </div>
      <PrimaryBtn onClick={save}>ESCOLHER PAÍSES →</PrimaryBtn>
    </FullScreen>
  )
}

function StepCountries() {
  const { state, dispatch } = useGame()
  const { playerCount, playerNames, selectedCountries } = state.setupData

  function confirm() {
    if (selectedCountries.length === playerCount) dispatch({ type: 'CONFIRM_COUNTRIES' })
  }

  return (
    <FullScreen title="ESCOLHER PAÍSES" subtitle={`Selecione ${playerCount} países — um por jogador`}>
      <p style={{ fontSize: 12, color: 'rgba(208,232,216,0.4)', marginBottom: 20, textAlign: 'center' }}>
        Cada país possui vantagens e limitações únicas. Nenhum é claramente superior.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 12, marginBottom: 28, width: '100%', maxWidth: 860 }}>
        {COUNTRIES.map((c, ci) => {
          const selectedIdx = selectedCountries.indexOf(c.id)
          const isSelected = selectedIdx >= 0
          const playerIdx = isSelected ? selectedIdx : -1

          return (
            <div key={c.id}
              className={`country-card ${isSelected ? 'selected' : ''}`}
              onClick={() => dispatch({ type: 'SELECT_COUNTRY', countryId: c.id })}
              style={{
                padding: '16px', borderRadius: 12,
                background: 'rgba(8,22,32,0.9)',
                border: `1px solid ${isSelected ? c.color + '60' : 'rgba(0,200,130,0.12)'}`,
                position: 'relative',
              }}>
              {isSelected && (
                <div style={{
                  position: 'absolute', top: 8, right: 10, fontSize: 10, fontFamily: 'JetBrains Mono',
                  color: c.color, background: c.color + '20', padding: '2px 8px', borderRadius: 4,
                }}>
                  {playerNames[playerIdx] || `J${playerIdx + 1}`}
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <span style={{ fontSize: 28 }}>{c.flag}</span>
                <div>
                  <div style={{ fontFamily: 'Rajdhani', fontSize: 18, fontWeight: 600, color: isSelected ? c.color : '#d0e8d8' }}>{c.name}</div>
                </div>
              </div>
              <p style={{ fontSize: 11, color: 'rgba(208,232,216,0.5)', margin: '0 0 10px', lineHeight: 1.5 }}>{c.description.slice(0, 100)}...</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <Tag color="#4ade80">▸ {c.specialAdvantage.split('.')[0]}</Tag>
                <Tag color="#f87171">▸ {c.specialLimitation.split('.')[0]}</Tag>
              </div>
              <div style={{ marginTop: 10, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {Object.entries(c.startingIndicators).map(([k, v]) => (
                  <div key={k} style={{ fontSize: 10, color: 'rgba(208,232,216,0.4)', fontFamily: 'JetBrains Mono' }}>
                    {k.slice(0, 3).toUpperCase()}:{v}
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
      <PrimaryBtn onClick={confirm} disabled={selectedCountries.length < playerCount}>
        VER FICHAS DOS PAÍSES →
      </PrimaryBtn>
    </FullScreen>
  )
}

function StepCards() {
  const { state, dispatch } = useGame()
  const { currentCardIndex, playerNames, selectedCountries } = state.setupData
  const country = COUNTRIES.find(c => c.id === selectedCountries[currentCardIndex])!
  const playerName = playerNames[currentCardIndex] || `Jogador ${currentCardIndex + 1}`
  const isLast = currentCardIndex >= state.setupData.playerCount - 1

  const indicators = [
    { key: 'energia', label: 'Energia', icon: '⚡', color: '#facc15' },
    { key: 'economia', label: 'Economia', icon: '💰', color: '#4ade80' },
    { key: 'sustentabilidade', label: 'Sustentabilidade', icon: '🌱', color: '#34d399' },
    { key: 'tecnologia', label: 'Tecnologia', icon: '🔬', color: '#60a5fa' },
    { key: 'diplomacia', label: 'Diplomacia', icon: '🤝', color: '#a78bfa' },
  ]

  return (
    <FullScreen title={`FICHA DE PAÍS — ${playerName}`} subtitle="Conheça sua nação antes de começar">
      <div style={{
        maxWidth: 500, width: '100%',
        background: 'rgba(8,22,32,0.95)', border: `2px solid ${country.color}40`,
        borderRadius: 16, padding: '28px', marginBottom: 28,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
          <span style={{ fontSize: 48 }}>{country.flag}</span>
          <div>
            <div style={{ fontFamily: 'Rajdhani', fontSize: 26, fontWeight: 700, color: country.color }}>{country.name}</div>
            <div style={{ fontSize: 11, color: 'rgba(208,232,216,0.4)' }}>Líder: {playerName}</div>
          </div>
        </div>

        <p style={{ fontSize: 12, color: 'rgba(208,232,216,0.6)', lineHeight: 1.6, marginBottom: 18 }}>{country.description}</p>

        <div style={{ marginBottom: 18 }}>
          {indicators.map(ind => {
            const val = country.startingIndicators[ind.key as keyof typeof country.startingIndicators]
            return (
              <div key={ind.key} style={{ marginBottom: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 4, color: 'rgba(208,232,216,0.6)' }}>
                  <span>{ind.icon} {ind.label}</span>
                  <span style={{ fontFamily: 'JetBrains Mono', color: ind.color }}>{val}/20</span>
                </div>
                <div className="ind-bar-track">
                  <div className="ind-bar-fill" style={{ width: `${(val / 20) * 100}%`, background: ind.color }} />
                </div>
              </div>
            )
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
          <div style={{ background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.2)', borderRadius: 8, padding: '10px 12px' }}>
            <div style={{ fontSize: 10, color: '#4ade80', marginBottom: 4, letterSpacing: '0.08em' }}>VANTAGEM</div>
            <div style={{ fontSize: 11, color: 'rgba(208,232,216,0.7)', lineHeight: 1.4 }}>{country.specialAdvantage}</div>
          </div>
          <div style={{ background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.2)', borderRadius: 8, padding: '10px 12px' }}>
            <div style={{ fontSize: 10, color: '#f87171', marginBottom: 4, letterSpacing: '0.08em' }}>LIMITAÇÃO</div>
            <div style={{ fontSize: 11, color: 'rgba(208,232,216,0.7)', lineHeight: 1.4 }}>{country.specialLimitation}</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 16, fontSize: 11, color: 'rgba(208,232,216,0.4)' }}>
          <span>💰 Dinheiro: {country.startingResources.dinheiro}</span>
          <span>⚡ Produção: {country.energyProduction}</span>
          <span>📊 Demanda: {country.energyDemand}</span>
        </div>
      </div>

      <PrimaryBtn onClick={() => dispatch({ type: 'NEXT_CARD' })}>
        {isLast ? 'VER MISSÕES NACIONAIS →' : 'PRÓXIMO JOGADOR →'}
      </PrimaryBtn>
    </FullScreen>
  )
}

function StepMissions() {
  const { state, dispatch } = useGame()
  const { missionRevealFor, playerNames, selectedCountries, playerCount } = state.setupData
  const [revealed, setRevealed] = useState(false)
  const idx = missionRevealFor ?? 0
  const playerName = playerNames[idx] || `Jogador ${idx + 1}`

  // Assign missions deterministically
  const missionIdx = idx % MISSIONS.length
  const mission = MISSIONS[missionIdx]

  function next() {
    setRevealed(false)
    const isLast = idx >= playerCount - 1
    if (isLast) {
      dispatch({ type: 'CONFIRM_MISSIONS' })
    } else {
      dispatch({ type: 'CONFIRM_MISSIONS' })
    }
  }

  return (
    <FullScreen title="MISSÕES NACIONAIS" subtitle="Cada jogador recebe uma missão secreta. Somente você deve ver.">
      <div style={{ maxWidth: 440, width: '100%', marginBottom: 24 }}>
        <div className="panel" style={{ borderRadius: 14, padding: '20px', marginBottom: 16, textAlign: 'center' }}>
          <div style={{ fontSize: 13, color: 'rgba(208,232,216,0.4)', marginBottom: 8 }}>
            Missão de <span style={{ color: '#d0e8d8' }}>{playerName}</span>
          </div>
          {!revealed ? (
            <button onClick={() => setRevealed(true)} style={{
              background: 'rgba(0,200,130,0.1)', border: '1px solid rgba(0,200,130,0.3)',
              borderRadius: 10, padding: '16px 28px', color: '#00c882',
              fontFamily: 'Rajdhani', fontSize: 16, fontWeight: 600, cursor: 'pointer',
            }}>
              🔒 REVELAR MISSÃO (apenas {playerName} pode ver)
            </button>
          ) : (
            <div>
              <div style={{ fontFamily: 'Rajdhani', fontSize: 22, fontWeight: 700, color: '#00c882', marginBottom: 8 }}>
                🎯 {mission.title}
              </div>
              <p style={{ fontSize: 13, color: 'rgba(208,232,216,0.7)', lineHeight: 1.6 }}>{mission.description}</p>
              <div style={{ fontSize: 11, color: 'rgba(208,232,216,0.3)', marginTop: 12 }}>
                Cumprir a missão = +5 pontos na pontuação final
              </div>
            </div>
          )}
        </div>
        {revealed && (
          <PrimaryBtn onClick={next}>
            {idx >= playerCount - 1 ? 'SORTEAR PRIMEIRO JOGADOR →' : `PRÓXIMO: ${playerNames[idx + 1] || `Jogador ${idx + 2}`} →`}
          </PrimaryBtn>
        )}
      </div>
    </FullScreen>
  )
}

function StepDraw() {
  const { state, dispatch } = useGame()
  const { drawnFirstPlayer, playerNames, playerCount } = state.setupData
  const [spinning, setSpinning] = useState(false)

  function draw() {
    setSpinning(true)
    setTimeout(() => {
      dispatch({ type: 'DRAW_FIRST_PLAYER' })
      setSpinning(false)
    }, 1200)
  }

  const winner = drawnFirstPlayer !== null ? playerNames[drawnFirstPlayer] || `Jogador ${drawnFirstPlayer + 1}` : null

  return (
    <FullScreen title="SORTEAR PRIMEIRO JOGADOR" subtitle="Quem começa a primeira rodada?">
      <div style={{ textAlign: 'center', maxWidth: 400 }}>
        <div style={{
          width: 120, height: 120, borderRadius: '50%', margin: '0 auto 28px',
          border: `3px solid ${spinning ? '#facc15' : winner ? '#00c882' : 'rgba(0,200,130,0.3)'}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: winner && !spinning ? 48 : 36,
          background: spinning ? 'rgba(250,204,21,0.1)' : 'rgba(0,200,130,0.05)',
          transition: 'all 0.3s',
          animation: spinning ? 'spin 0.8s linear infinite' : 'none',
        }}>
          {spinning ? '🎲' : winner ? '🏆' : '🎲'}
        </div>

        {winner && !spinning && (
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 13, color: 'rgba(208,232,216,0.4)', marginBottom: 6 }}>Primeiro a jogar:</div>
            <div style={{ fontFamily: 'Rajdhani', fontSize: 28, fontWeight: 700, color: '#00c882' }}>{winner}</div>
            <div style={{ fontSize: 12, color: 'rgba(208,232,216,0.4)', marginTop: 6 }}>
              A ordem de início rotaciona a cada rodada para equilibrar a partida.
            </div>
          </div>
        )}

        {!winner && !spinning && (
          <button onClick={draw} className="action-btn" style={{
            background: 'rgba(250,204,21,0.1)', border: '1px solid rgba(250,204,21,0.3)',
            borderRadius: 12, padding: '14px 32px', color: '#facc15',
            fontFamily: 'Rajdhani', fontSize: 20, fontWeight: 700, cursor: 'pointer', marginBottom: 20,
          }}>
            🎲 SORTEAR
          </button>
        )}

        {winner && !spinning && (
          <PrimaryBtn onClick={() => dispatch({ type: 'START_GAME' })}>
            ▶ INICIAR PARTIDA
          </PrimaryBtn>
        )}
      </div>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </FullScreen>
  )
}

// ── Shared components ──

function FullScreen({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div style={{
      minHeight: '100vh', background: '#040e16', display: 'flex',
      flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '32px 24px',
    }}>
      <div style={{ marginBottom: 6, textAlign: 'center' }}>
        <div style={{ fontSize: 10, letterSpacing: '0.25em', color: '#00c882', fontFamily: 'JetBrains Mono', marginBottom: 8 }}>
          ENERGIA GLOBAL
        </div>
        <h2 style={{ fontFamily: 'Rajdhani', fontSize: 28, fontWeight: 700, color: '#d0e8d8', margin: 0 }}>{title}</h2>
        <p style={{ fontSize: 13, color: 'rgba(208,232,216,0.4)', margin: '6px 0 28px' }}>{subtitle}</p>
      </div>
      {children}
    </div>
  )
}

function PrimaryBtn({ onClick, disabled, children }: { onClick: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button onClick={onClick} disabled={disabled} className="action-btn"
      style={{
        background: disabled ? 'rgba(0,200,130,0.05)' : 'rgba(0,200,130,0.15)',
        border: `1px solid ${disabled ? 'rgba(0,200,130,0.1)' : 'rgba(0,200,130,0.4)'}`,
        borderRadius: 10, padding: '12px 32px', color: disabled ? 'rgba(208,232,216,0.3)' : '#00c882',
        fontFamily: 'Rajdhani', fontSize: 16, fontWeight: 700, letterSpacing: '0.05em',
        cursor: disabled ? 'not-allowed' : 'pointer',
      }}>
      {children}
    </button>
  )
}

function Tag({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <span style={{
      fontSize: 10, padding: '2px 6px', borderRadius: 4,
      background: color + '18', color, border: `1px solid ${color}30`,
    }}>{children}</span>
  )
}
