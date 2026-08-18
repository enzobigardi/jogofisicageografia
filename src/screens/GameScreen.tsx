import { useGame, GLOBAL_EVENTS, COUNTRIES } from '../game/GameContext'
import PlayerPanel from '../components/game/PlayerPanel'
import MapView from '../components/game/MapView'
import ResourcePanel from '../components/game/ResourcePanel'
import ActionBar from '../components/game/ActionBar'
import {
  EventModal, ResolutionModal,
  BuildModal, ExploreModal, ResearchModal, NegotiateModal, DiplomacyModal, HelpModal,
} from '../components/game/Modals'

export default function GameScreen() {
  const { state, dispatch, currentPlayer } = useGame()
  const { round, globalStability, subPhase, actionPoints, players, turnOrder, currentTurnIndex } = state

  const event = GLOBAL_EVENTS.find(e => e.id === state.activeEventId)
  const nextTurnIdx = currentTurnIndex + 1
  const nextPlayer = nextTurnIdx < turnOrder.length ? players[turnOrder[nextTurnIdx]] : null
  const nextCountry = nextPlayer ? COUNTRIES.find(c => c.id === nextPlayer.countryId) : null
  const currentCountry = currentPlayer ? COUNTRIES.find(c => c.id === currentPlayer.countryId) : null

  const stabilityColor = globalStability > 60 ? '#4ade80' : globalStability > 30 ? '#facc15' : '#f87171'
  const stabilityClass = globalStability > 60 ? 'stability-good' : globalStability > 30 ? 'stability-warning' : 'stability-critical'

  function handleAction(action: 'explore' | 'build' | 'research' | 'negotiate' | 'diplomacy') {
    if (actionPoints <= 0) return
    dispatch({ type: 'OPEN_MODAL', modal: action })
  }

  function handleEndTurn() {
    dispatch({ type: 'END_TURN' })
  }

  return (
    <div style={{
      height: '100vh', display: 'flex', flexDirection: 'column',
      background: '#040e16', overflow: 'hidden',
    }}>
      {/* ── Top bar ── */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '8px 16px',
        background: 'rgba(4,14,22,0.98)', borderBottom: '1px solid rgba(0,200,130,0.1)',
        flexShrink: 0,
      }}>
        <div style={{ fontFamily: 'Rajdhani', fontSize: 14, fontWeight: 700, color: '#00c882', letterSpacing: '0.1em', flexShrink: 0 }}>
          ENERGIA GLOBAL
        </div>

        <div style={{ width: 1, height: 24, background: 'rgba(0,200,130,0.15)' }} />

        {/* Round */}
        <div style={{ textAlign: 'center', flexShrink: 0 }}>
          <div style={{ fontSize: 9, letterSpacing: '0.12em', color: 'rgba(208,232,216,0.35)' }}>RODADA</div>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: 16, color: '#d0e8d8' }}>{round}/8</div>
        </div>

        <div style={{ width: 1, height: 24, background: 'rgba(0,200,130,0.1)' }} />

        {/* Global stability */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3, fontSize: 9 }}>
            <span style={{ color: 'rgba(208,232,216,0.35)', letterSpacing: '0.1em' }}>ESTABILIDADE GLOBAL</span>
            <span className={stabilityClass} style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>{globalStability}%</span>
          </div>
          <div style={{ height: 4, background: 'rgba(208,232,216,0.06)', borderRadius: 2 }}>
            <div style={{
              height: '100%', borderRadius: 2,
              width: `${globalStability}%`, background: stabilityColor,
              transition: 'width 0.5s ease',
              boxShadow: globalStability <= 30 ? `0 0 8px ${stabilityColor}` : 'none',
            }} />
          </div>
        </div>

        <div style={{ width: 1, height: 24, background: 'rgba(0,200,130,0.1)' }} />

        {/* Current player */}
        <div style={{ textAlign: 'center', flexShrink: 0 }}>
          <div style={{ fontSize: 9, letterSpacing: '0.1em', color: 'rgba(208,232,216,0.35)' }}>VEZ DE</div>
          <div style={{ fontFamily: 'Rajdhani', fontSize: 13, fontWeight: 600, color: currentCountry?.color ?? '#d0e8d8' }}>
            {currentPlayer ? `${COUNTRIES.find(c => c.id === currentPlayer.countryId)?.flag} ${currentPlayer.name}` : '—'}
          </div>
        </div>

        {/* Next player */}
        {nextPlayer && (
          <>
            <div style={{ width: 1, height: 24, background: 'rgba(0,200,130,0.08)' }} />
            <div style={{ textAlign: 'center', flexShrink: 0 }}>
              <div style={{ fontSize: 9, letterSpacing: '0.1em', color: 'rgba(208,232,216,0.25)' }}>PRÓXIMO</div>
              <div style={{ fontSize: 12, color: 'rgba(208,232,216,0.4)' }}>
                {COUNTRIES.find(c => c.id === nextPlayer.countryId)?.flag} {nextPlayer.name}
              </div>
            </div>
          </>
        )}

        {/* Event */}
        {event && subPhase !== 'EVENT' && (
          <>
            <div style={{ width: 1, height: 24, background: 'rgba(0,200,130,0.08)' }} />
            <div style={{ flexShrink: 0, fontSize: 11, color: 'rgba(250,204,21,0.6)' }}>
              {event.icon} {event.name}
            </div>
          </>
        )}

        {/* Ações */}
        <div style={{ flexShrink: 0, display: 'flex', gap: 4, alignItems: 'center' }}>
          {[0, 1].map(i => (
            <div key={i} style={{
              width: 12, height: 12, borderRadius: 3,
              background: i < actionPoints ? '#00c882' : 'rgba(0,200,130,0.1)',
              border: '1px solid rgba(0,200,130,0.3)',
            }} />
          ))}
        </div>
      </div>

      {/* ── Main content ── */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Left: Player panels */}
        <div style={{
          width: 180, flexShrink: 0, padding: '10px 8px',
          borderRight: '1px solid rgba(0,200,130,0.08)',
          overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8,
        }}>
          {players.map(p => (
            <PlayerPanel key={p.id} player={p} isActive={p.id === (currentPlayer?.id ?? -1)} />
          ))}
        </div>

        {/* Center: Map */}
        <div style={{ flex: 1, padding: '10px', overflow: 'hidden' }}>
          <MapView
            onRegionClick={(id) => {
              dispatch({ type: 'OPEN_MODAL', modal: 'explore' })
            }}
            exploredRegions={players.flatMap(p => p.exploredRegions)}
          />
        </div>

        {/* Right: Resources */}
        <div style={{
          width: 180, flexShrink: 0, padding: '10px 8px',
          borderLeft: '1px solid rgba(0,200,130,0.08)',
          overflowY: 'auto',
        }}>
          {currentPlayer && <ResourcePanel player={currentPlayer} />}
        </div>
      </div>

      {/* ── Bottom: Action bar ── */}
      <ActionBar
        onAction={handleAction}
        onEndTurn={handleEndTurn}
        onHelp={() => dispatch({ type: 'OPEN_MODAL', modal: 'help' })}
      />

      {/* ── Modals ── */}
      {subPhase === 'EVENT' && <EventModal />}
      {state.showResolution && !state.phase.includes('GAME') && <ResolutionModal />}
      {state.activeModal === 'build' && <BuildModal onClose={() => dispatch({ type: 'CLOSE_MODAL' })} />}
      {state.activeModal === 'explore' && <ExploreModal onClose={() => dispatch({ type: 'CLOSE_MODAL' })} />}
      {state.activeModal === 'research' && <ResearchModal onClose={() => dispatch({ type: 'CLOSE_MODAL' })} />}
      {state.activeModal === 'negotiate' && !state.negotiation && <NegotiateModal onClose={() => dispatch({ type: 'CLOSE_MODAL' })} />}
      {state.activeModal === 'negotiate' && state.negotiation && <NegotiateModal onClose={() => dispatch({ type: 'CLOSE_MODAL' })} />}
      {state.activeModal === 'diplomacy' && <DiplomacyModal onClose={() => dispatch({ type: 'CLOSE_MODAL' })} />}
      {state.activeModal === 'help' && <HelpModal onClose={() => dispatch({ type: 'CLOSE_MODAL' })} />}
    </div>
  )
}
