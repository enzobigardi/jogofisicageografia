import { COUNTRIES, MISSIONS } from '../../game/GameContext'
import type { PlayerState } from '../../game/types'

interface Props {
  player: PlayerState
  isActive: boolean
}

const INDICATORS = [
  { key: 'energia', label: 'Energia', icon: '⚡', color: '#facc15' },
  { key: 'economia', label: 'Economia', icon: '💰', color: '#4ade80' },
  { key: 'sustentabilidade', label: 'Sust.', icon: '🌱', color: '#34d399' },
  { key: 'tecnologia', label: 'Tecnologia', icon: '🔬', color: '#60a5fa' },
  { key: 'diplomacia', label: 'Diplomacia', icon: '🤝', color: '#a78bfa' },
] as const

export default function PlayerPanel({ player, isActive }: Props) {
  const country = COUNTRIES.find(c => c.id === player.countryId)!
  const mission = MISSIONS.find(m => m.id === player.missionId)

  return (
    <div className={`panel ${isActive ? 'active-turn' : ''}`} style={{
      borderRadius: 12, padding: '14px 12px',
      borderColor: isActive ? country.color + '60' : undefined,
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <span style={{ fontSize: 22 }}>{country.flag}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'Rajdhani', fontSize: 15, fontWeight: 600, color: isActive ? country.color : '#d0e8d8', lineHeight: 1 }}>
            {player.name}
          </div>
          <div style={{ fontSize: 10, color: 'rgba(208,232,216,0.4)', marginTop: 2 }}>{country.name}</div>
        </div>
        {isActive && (
          <div style={{
            fontSize: 9, padding: '2px 6px', borderRadius: 4,
            background: country.color + '20', color: country.color,
            fontFamily: 'JetBrains Mono', border: `1px solid ${country.color}40`,
          }}>
            VEZ
          </div>
        )}
      </div>

      {/* Indicators */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        {INDICATORS.map(ind => {
          const val = player.indicators[ind.key]
          const pct = (val / 20) * 100
          const warn = val <= 5
          return (
            <div key={ind.key}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3, fontSize: 10 }}>
                <span style={{ color: 'rgba(208,232,216,0.5)' }}>{ind.icon} {ind.label}</span>
                <span style={{ fontFamily: 'JetBrains Mono', color: warn ? '#f87171' : ind.color, fontSize: 11 }}>{val}</span>
              </div>
              <div className="ind-bar-track">
                <div className="ind-bar-fill" style={{
                  width: `${pct}%`,
                  background: warn ? '#f87171' : ind.color,
                }} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Energy status */}
      <div style={{
        marginTop: 10, display: 'flex', justifyContent: 'space-between', fontSize: 10,
        padding: '6px 8px', borderRadius: 6,
        background: player.energyProduction >= player.energyDemand ? 'rgba(74,222,128,0.06)' : 'rgba(248,113,113,0.08)',
        border: `1px solid ${player.energyProduction >= player.energyDemand ? 'rgba(74,222,128,0.15)' : 'rgba(248,113,113,0.2)'}`,
      }}>
        <span style={{ color: 'rgba(208,232,216,0.5)' }}>⚡ Prod/Dem</span>
        <span style={{ fontFamily: 'JetBrains Mono', color: player.energyProduction >= player.energyDemand ? '#4ade80' : '#f87171' }}>
          {player.energyProduction}/{player.energyDemand}
        </span>
      </div>

      {/* Dinheiro */}
      <div style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'rgba(208,232,216,0.4)' }}>
        <span>💰 Dinheiro</span>
        <span style={{ fontFamily: 'JetBrains Mono', color: '#facc15' }}>{player.resources.dinheiro}</span>
      </div>

      {/* Mission */}
      {mission && (
        <div style={{
          marginTop: 8, fontSize: 10, padding: '5px 7px', borderRadius: 6,
          background: player.missionCompleted ? 'rgba(0,200,130,0.1)' : 'rgba(167,139,250,0.06)',
          border: `1px solid ${player.missionCompleted ? 'rgba(0,200,130,0.3)' : 'rgba(167,139,250,0.15)'}`,
          color: player.missionCompleted ? '#00c882' : 'rgba(208,232,216,0.4)',
        }}>
          {player.missionCompleted ? '🎯 Missão cumprida! +5pts' : `🔒 Missão: ${mission.title}`}
        </div>
      )}

      {/* Built plants count */}
      {player.builtPlants.length > 0 && (
        <div style={{ marginTop: 6, fontSize: 10, color: 'rgba(208,232,216,0.4)' }}>
          🏗 {player.builtPlants.length} usina(s) · 🔬 {player.researchedTechs.length} tec.
        </div>
      )}
    </div>
  )
}
