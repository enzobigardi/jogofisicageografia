import { RESOURCE_ICONS, RESOURCE_LABELS } from '../../game/types'
import { POWER_PLANTS, TECHNOLOGIES, COUNTRIES } from '../../game/GameContext'
import type { PlayerState } from '../../game/types'

interface Props {
  player: PlayerState
}

export default function ResourcePanel({ player }: Props) {
  const country = COUNTRIES.find(c => c.id === player.countryId)!
  const resourceKeys = Object.keys(player.resources).filter(k => k !== 'dinheiro') as (keyof typeof player.resources)[]
  const ownedResources = resourceKeys.filter(k => player.resources[k] > 0)

  const builtPlants = player.builtPlants.map(id => POWER_PLANTS.find(p => p.id === id)).filter(Boolean)
  const researchedTechs = player.researchedTechs.map(id => TECHNOLOGIES.find(t => t.id === id)).filter(Boolean)

  const diplomacyLevels: Record<string, string> = {
    none: 'Sem acordo', trade: 'Comercial', freeZone: 'ZLC',
    customs: 'UA', commonMarket: 'Mercado Comum',
  }

  const contracts = player.contracts

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, height: '100%', overflowY: 'auto' }}>
      {/* Resources */}
      <div className="panel" style={{ borderRadius: 10, padding: '12px' }}>
        <div style={{ fontSize: 10, letterSpacing: '0.1em', color: 'rgba(208,232,216,0.3)', marginBottom: 8 }}>RECURSOS</div>
        {ownedResources.length === 0 ? (
          <div style={{ fontSize: 11, color: 'rgba(208,232,216,0.3)' }}>Nenhum recurso</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 5 }}>
            {ownedResources.map(k => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11 }}>
                <span style={{ color: 'rgba(208,232,216,0.5)' }}>{RESOURCE_ICONS[k]} {RESOURCE_LABELS[k].slice(0, 8)}</span>
                <span style={{ fontFamily: 'JetBrains Mono', color: '#facc15' }}>{player.resources[k]}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Energy balance */}
      <div className="panel" style={{ borderRadius: 10, padding: '12px' }}>
        <div style={{ fontSize: 10, letterSpacing: '0.1em', color: 'rgba(208,232,216,0.3)', marginBottom: 8 }}>BALANÇO ENERGÉTICO</div>
        <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
          <div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 20, color: '#4ade80' }}>{player.energyProduction}</div>
            <div style={{ fontSize: 9, color: 'rgba(208,232,216,0.4)' }}>Produção</div>
          </div>
          <div style={{ color: 'rgba(208,232,216,0.2)', fontSize: 18, alignSelf: 'center' }}>/</div>
          <div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 20, color: '#f87171' }}>{player.energyDemand}</div>
            <div style={{ fontSize: 9, color: 'rgba(208,232,216,0.4)' }}>Demanda</div>
          </div>
        </div>
        <div style={{
          marginTop: 8, textAlign: 'center', fontSize: 11, fontFamily: 'JetBrains Mono',
          color: player.energyProduction >= player.energyDemand ? '#4ade80' : '#f87171',
        }}>
          {player.energyProduction >= player.energyDemand
            ? `✓ Superávit +${player.energyProduction - player.energyDemand}`
            : `⚠ Déficit -${player.energyDemand - player.energyProduction}`}
        </div>
        {player.deficitStreak > 0 && (
          <div style={{ fontSize: 10, color: '#f87171', marginTop: 4, textAlign: 'center' }}>
            ⚠ {player.deficitStreak}× déficit consecutivo
          </div>
        )}
        {player.blackouts > 0 && (
          <div style={{ fontSize: 10, color: '#ef4444', marginTop: 2, textAlign: 'center' }}>
            💥 {player.blackouts} blackout(s)
          </div>
        )}
      </div>

      {/* Usinas */}
      {builtPlants.length > 0 && (
        <div className="panel" style={{ borderRadius: 10, padding: '12px' }}>
          <div style={{ fontSize: 10, letterSpacing: '0.1em', color: 'rgba(208,232,216,0.3)', marginBottom: 8 }}>USINAS ({builtPlants.length})</div>
          {builtPlants.map(plant => plant && (
            <div key={plant.id} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5, fontSize: 11 }}>
              <span>{plant.icon}</span>
              <span style={{ flex: 1, color: 'rgba(208,232,216,0.6)', fontSize: 10 }}>{plant.name.split(' ').slice(0, 2).join(' ')}</span>
              <span style={{ fontFamily: 'JetBrains Mono', color: '#4ade80', fontSize: 10 }}>+{plant.energyOutput}⚡</span>
            </div>
          ))}
        </div>
      )}

      {/* Tecnologias */}
      {researchedTechs.length > 0 && (
        <div className="panel" style={{ borderRadius: 10, padding: '12px' }}>
          <div style={{ fontSize: 10, letterSpacing: '0.1em', color: 'rgba(208,232,216,0.3)', marginBottom: 8 }}>TECNOLOGIAS</div>
          {researchedTechs.map(tech => tech && (
            <div key={tech.id} style={{ fontSize: 10, color: '#60a5fa', marginBottom: 4 }}>
              {tech.icon} {tech.name}
            </div>
          ))}
        </div>
      )}

      {/* Diplomacia */}
      <div className="panel" style={{ borderRadius: 10, padding: '12px' }}>
        <div style={{ fontSize: 10, letterSpacing: '0.1em', color: 'rgba(208,232,216,0.3)', marginBottom: 8 }}>RELAÇÕES DIPLOMÁTICAS</div>
        {Object.entries(player.diplomaticRelations).filter(([, v]) => v !== 'none').length === 0 ? (
          <div style={{ fontSize: 10, color: 'rgba(208,232,216,0.3)' }}>Nenhum acordo ativo</div>
        ) : (
          Object.entries(player.diplomaticRelations).filter(([, v]) => v !== 'none').map(([otherId, level]) => (
            <div key={otherId} style={{ fontSize: 10, color: '#a78bfa', marginBottom: 4 }}>
              🤝 J{parseInt(otherId) + 1}: {diplomacyLevels[level]}
            </div>
          ))
        )}
      </div>

      {/* Contratos */}
      {contracts.length > 0 && (
        <div className="panel" style={{ borderRadius: 10, padding: '12px' }}>
          <div style={{ fontSize: 10, letterSpacing: '0.1em', color: 'rgba(208,232,216,0.3)', marginBottom: 8 }}>CONTRATOS ATIVOS</div>
          {contracts.map(c => (
            <div key={c.id} style={{
              fontSize: 10, padding: '5px 7px', borderRadius: 6, marginBottom: 5,
              background: 'rgba(167,139,250,0.06)', border: '1px solid rgba(167,139,250,0.15)',
              color: 'rgba(208,232,216,0.6)',
            }}>
              <span>📋 Com J{(c.fromPlayerId === player.id ? c.toPlayerId : c.fromPlayerId) + 1}</span>
              <span style={{ float: 'right', color: '#a78bfa' }}>{c.roundsLeft} rod.</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
