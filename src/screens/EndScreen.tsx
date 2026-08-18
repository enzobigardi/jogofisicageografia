import { useGame, COUNTRIES, MISSIONS } from '../game/GameContext'
import { END_TITLES } from '../game/data'
import type { PlayerState } from '../game/types'

function calcScore(p: PlayerState): number {
  const indScore = Object.values(p.indicators).reduce((a, v) => a + v, 0)
  const missionBonus = p.missionCompleted ? 5 : 0
  return indScore + missionBonus
}

function getTitle(p: PlayerState): string {
  for (const t of END_TITLES) {
    if (t.condition(p)) return t.title
  }
  return 'Gestor Energético'
}

export default function EndScreen() {
  const { state, dispatch } = useGame()
  const { players, globalStability, gameOverReason } = state

  const collapsed = globalStability <= 0

  const ranked = [...players]
    .map(p => ({ ...p, score: calcScore(p), title: getTitle(p) }))
    .sort((a, b) => {
      if (a.score !== b.score) return b.score - a.score
      if (a.indicators.sustentabilidade !== b.indicators.sustentabilidade) return b.indicators.sustentabilidade - a.indicators.sustentabilidade
      if (a.indicators.energia !== b.indicators.energia) return b.indicators.energia - a.indicators.energia
      return b.indicators.diplomacia - a.indicators.diplomacia
    })

  const winner = ranked[0]
  const winnerCountry = COUNTRIES.find(c => c.id === winner.countryId)!

  const indicators = [
    { key: 'energia', label: 'Energia', icon: '⚡', color: '#facc15' },
    { key: 'economia', label: 'Economia', icon: '💰', color: '#4ade80' },
    { key: 'sustentabilidade', label: 'Sust.', icon: '🌱', color: '#34d399' },
    { key: 'tecnologia', label: 'Tecnologia', icon: '🔬', color: '#60a5fa' },
    { key: 'diplomacia', label: 'Diplomacia', icon: '🤝', color: '#a78bfa' },
  ] as const

  return (
    <div style={{
      minHeight: '100vh', background: '#040e16',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      padding: '32px 24px',
    }}>
      {/* Background */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none',
        background: collapsed
          ? 'radial-gradient(ellipse 60% 50% at 50% 30%, rgba(239,68,68,0.08) 0%, transparent 70%)'
          : 'radial-gradient(ellipse 60% 50% at 50% 30%, rgba(0,200,130,0.06) 0%, transparent 70%)',
      }} />

      <div style={{ position: 'relative', maxWidth: 820, width: '100%' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          {collapsed ? (
            <>
              <div style={{ fontSize: 56, marginBottom: 12 }}>💀</div>
              <h1 style={{ fontFamily: 'Rajdhani', fontSize: 36, fontWeight: 700, color: '#f87171', margin: '0 0 8px' }}>
                COLAPSO ENERGÉTICO GLOBAL
              </h1>
              <p style={{ fontSize: 14, color: 'rgba(208,232,216,0.5)' }}>
                A Estabilidade Energética Global chegou a zero. Todos os países foram derrotados.
              </p>
            </>
          ) : (
            <>
              <div style={{ fontSize: 10, letterSpacing: '0.25em', color: '#00c882', fontFamily: 'JetBrains Mono', marginBottom: 12 }}>
                PARTIDA ENCERRADA — 8 RODADAS
              </div>
              <h1 style={{ fontFamily: 'Rajdhani', fontSize: 36, fontWeight: 700, color: '#d0e8d8', margin: '0 0 8px' }}>
                RESULTADO FINAL
              </h1>
              <div style={{ fontSize: 24, marginBottom: 8 }}>
                {winnerCountry.flag} <span style={{ fontFamily: 'Rajdhani', color: winnerCountry.color }}>{winner.name}</span>
                <span style={{ fontSize: 14, color: 'rgba(208,232,216,0.5)', marginLeft: 12 }}>vencedor</span>
              </div>
              <div style={{ fontSize: 13, color: '#a78bfa' }}>{winner.title}</div>
            </>
          )}
        </div>

        {/* Ranking */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 11, letterSpacing: '0.15em', color: 'rgba(208,232,216,0.35)', marginBottom: 12, fontFamily: 'JetBrains Mono' }}>
            ÍNDICE DE SEGURANÇA ENERGÉTICA
          </div>
          {ranked.map((p, i) => {
            const country = COUNTRIES.find(c => c.id === p.countryId)!
            const mission = MISSIONS.find(m => m.id === p.missionId)
            const isWinner = i === 0 && !collapsed
            return (
              <div key={p.id} style={{
                background: isWinner ? `${country.color}12` : 'rgba(8,22,32,0.9)',
                border: `1px solid ${isWinner ? country.color + '40' : 'rgba(0,200,130,0.1)'}`,
                borderRadius: 14, padding: '16px 20px', marginBottom: 12,
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
                  {/* Rank + player */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: isWinner ? country.color + '30' : 'rgba(208,232,216,0.06)',
                      border: `1px solid ${isWinner ? country.color + '50' : 'rgba(208,232,216,0.1)'}`,
                      fontFamily: 'Rajdhani', fontSize: 18, fontWeight: 700,
                      color: isWinner ? country.color : 'rgba(208,232,216,0.5)',
                    }}>
                      {collapsed ? '☠' : i + 1}
                    </div>
                    <div>
                      <div style={{ fontFamily: 'Rajdhani', fontSize: 16, fontWeight: 600, color: country.color }}>
                        {country.flag} {p.name}
                      </div>
                      <div style={{ fontSize: 11, color: 'rgba(208,232,216,0.4)' }}>{country.name}</div>
                    </div>
                  </div>

                  {/* Indicators */}
                  <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8, minWidth: 0 }}>
                    {indicators.map(ind => (
                      <div key={ind.key} style={{ textAlign: 'center' }}>
                        <div style={{ fontFamily: 'JetBrains Mono', fontSize: 18, color: ind.color }}>
                          {p.indicators[ind.key]}
                        </div>
                        <div style={{ fontSize: 9, color: 'rgba(208,232,216,0.4)', marginTop: 2 }}>{ind.icon} {ind.label}</div>
                        <div className="ind-bar-track" style={{ marginTop: 4 }}>
                          <div className="ind-bar-fill" style={{ width: `${(p.indicators[ind.key] / 20) * 100}%`, background: ind.color }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Score */}
                  <div style={{ textAlign: 'center', flexShrink: 0 }}>
                    <div style={{ fontFamily: 'Rajdhani', fontSize: 28, fontWeight: 700, color: isWinner ? country.color : '#d0e8d8' }}>
                      {p.score}
                    </div>
                    <div style={{ fontSize: 9, color: 'rgba(208,232,216,0.4)' }}>PONTOS</div>
                    {p.missionCompleted && <div style={{ fontSize: 9, color: '#00c882', marginTop: 2 }}>+5 missão</div>}
                  </div>
                </div>

                {/* Title + mission */}
                <div style={{ marginTop: 10, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{
                    fontSize: 11, padding: '3px 10px', borderRadius: 5,
                    background: country.color + '15', color: country.color,
                    border: `1px solid ${country.color}30`,
                  }}>
                    🏷 {p.title}
                  </span>
                  {mission && (
                    <span style={{
                      fontSize: 11, padding: '3px 10px', borderRadius: 5,
                      background: p.missionCompleted ? 'rgba(0,200,130,0.12)' : 'rgba(208,232,216,0.04)',
                      color: p.missionCompleted ? '#00c882' : 'rgba(208,232,216,0.35)',
                      border: `1px solid ${p.missionCompleted ? 'rgba(0,200,130,0.3)' : 'rgba(208,232,216,0.08)'}`,
                    }}>
                      🎯 {mission.title}: {p.missionCompleted ? '✓ Cumprida' : '✗ Não cumprida'}
                    </span>
                  )}
                  {p.blackouts > 0 && (
                    <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 5, background: 'rgba(248,113,113,0.1)', color: '#f87171', border: '1px solid rgba(248,113,113,0.2)' }}>
                      💥 {p.blackouts} blackout(s)
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 28 }}>
          {[
            { label: 'Estabilidade Final', value: `${globalStability}%`, color: stabilityColorOf(globalStability), icon: '🌍' },
            { label: 'Rodadas Jogadas', value: `${Math.min(state.round, 8)}/8`, color: '#d0e8d8', icon: '🔄' },
            { label: 'Total Jogadores', value: players.length, color: '#a78bfa', icon: '👥' },
          ].map(s => (
            <div key={s.label} style={{
              background: 'rgba(8,22,32,0.8)', border: '1px solid rgba(0,200,130,0.1)',
              borderRadius: 10, padding: '14px', textAlign: 'center',
            }}>
              <div style={{ fontSize: 22, marginBottom: 6 }}>{s.icon}</div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 20, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 11, color: 'rgba(208,232,216,0.4)', marginTop: 3 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Educational footer */}
        <div style={{
          background: 'rgba(0,200,130,0.04)', border: '1px solid rgba(0,200,130,0.12)',
          borderRadius: 12, padding: '16px 20px', marginBottom: 24,
        }}>
          <div style={{ fontFamily: 'Rajdhani', fontSize: 14, fontWeight: 600, color: '#00c882', marginBottom: 8 }}>
            💡 Reflexão Final
          </div>
          <p style={{ margin: 0, fontSize: 12, color: 'rgba(208,232,216,0.55)', lineHeight: 1.6 }}>
            Não existe uma única fonte energética capaz de resolver todos os problemas. Uma matriz segura depende de
            diversificação, conhecimento científico, planejamento, recursos, condições geográficas, tecnologia, economia,
            análise ambiental e cooperação internacional. Produzir energia envolve Física; decidir onde, como e com qual
            fonte envolve também Geografia, economia, meio ambiente e relações internacionais.
          </p>
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button
            onClick={() => dispatch({ type: 'GOTO_SETUP' })}
            style={{
              padding: '12px 28px', borderRadius: 10,
              background: 'rgba(0,200,130,0.12)', border: '1px solid rgba(0,200,130,0.35)',
              color: '#00c882', fontFamily: 'Rajdhani', fontSize: 16, fontWeight: 700, cursor: 'pointer',
            }}>
            ▶ JOGAR NOVAMENTE
          </button>
          <button
            onClick={() => { dispatch({ type: 'GOTO_SETUP' } as any); window.location.reload() }}
            style={{
              padding: '12px 28px', borderRadius: 10,
              background: 'rgba(208,232,216,0.04)', border: '1px solid rgba(208,232,216,0.12)',
              color: 'rgba(208,232,216,0.5)', fontFamily: 'Rajdhani', fontSize: 16, fontWeight: 700, cursor: 'pointer',
            }}
          >
            ← MENU PRINCIPAL
          </button>
        </div>
      </div>
    </div>
  )
}

function stabilityColorOf(s: number): string {
  return s > 60 ? '#4ade80' : s > 30 ? '#facc15' : '#f87171'
}
