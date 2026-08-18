import { useGame } from '../../game/GameContext'

interface Props {
  onAction: (action: 'explore' | 'build' | 'research' | 'negotiate' | 'diplomacy') => void
  onEndTurn: () => void
  onHelp: () => void
}

const ACTIONS = [
  { id: 'explore' as const, label: 'EXPLORAR', icon: '🗺', desc: 'Acesse regiões do mundo (Geografia)' },
  { id: 'build' as const, label: 'CONSTRUIR', icon: '🏗', desc: 'Construa usinas de energia (Física)' },
  { id: 'research' as const, label: 'PESQUISAR', icon: '🔬', desc: 'Desenvolva tecnologias avançadas' },
  { id: 'negotiate' as const, label: 'NEGOCIAR', icon: '💼', desc: 'Troque recursos com outros países' },
  { id: 'diplomacy' as const, label: 'DIPLOMACIA', icon: '🤝', desc: 'Aprofunde relações econômicas' },
]

export default function ActionBar({ onAction, onEndTurn, onHelp }: Props) {
  const { state } = useGame()
  const { actionPoints } = state
  const disabled = actionPoints <= 0

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      padding: '10px 16px',
      background: 'rgba(4,14,22,0.95)',
      borderTop: '1px solid rgba(0,200,130,0.1)',
    }}>
      {/* Action points */}
      <div style={{ flexShrink: 0, textAlign: 'center', minWidth: 70 }}>
        <div style={{ fontSize: 10, color: 'rgba(208,232,216,0.4)', marginBottom: 4, letterSpacing: '0.08em' }}>AÇÕES</div>
        <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
          {[0, 1].map(i => (
            <div key={i} style={{
              width: 18, height: 18, borderRadius: 4,
              background: i < actionPoints ? '#00c882' : 'rgba(0,200,130,0.1)',
              border: '1px solid rgba(0,200,130,0.3)',
              transition: 'background 0.2s',
            }} />
          ))}
        </div>
        <div style={{ fontSize: 9, color: actionPoints > 0 ? '#00c882' : '#f87171', marginTop: 3, fontFamily: 'JetBrains Mono' }}>
          {actionPoints}/2
        </div>
      </div>

      {/* Action buttons */}
      <div style={{ display: 'flex', gap: 6, flex: 1, justifyContent: 'center' }}>
        {ACTIONS.map(a => (
          <button
            key={a.id}
            onClick={() => onAction(a.id)}
            disabled={disabled}
            className="action-btn"
            title={a.desc}
            style={{
              flex: 1, maxWidth: 120, padding: '8px 4px',
              background: 'rgba(0,200,130,0.06)',
              border: '1px solid rgba(0,200,130,0.18)',
              borderRadius: 8, cursor: disabled ? 'not-allowed' : 'pointer',
              opacity: disabled ? 0.35 : 1, transition: 'all 0.15s',
            }}
          >
            <div style={{ fontSize: 18, marginBottom: 2 }}>{a.icon}</div>
            <div style={{ fontFamily: 'Rajdhani', fontSize: 11, fontWeight: 600, color: '#d0e8d8', letterSpacing: '0.05em' }}>
              {a.label}
            </div>
          </button>
        ))}
      </div>

      {/* End turn + help */}
      <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 5 }}>
        <button onClick={onEndTurn} className="action-btn"
          style={{
            padding: '8px 14px',
            background: 'rgba(250,204,21,0.1)', border: '1px solid rgba(250,204,21,0.3)',
            borderRadius: 8, color: '#facc15',
            fontFamily: 'Rajdhani', fontSize: 12, fontWeight: 600, cursor: 'pointer',
          }}>
          PASSAR TURNO ▶
        </button>
        <button onClick={onHelp} style={{
          padding: '5px 14px',
          background: 'none', border: '1px solid rgba(208,232,216,0.1)',
          borderRadius: 6, color: 'rgba(208,232,216,0.4)',
          fontSize: 10, cursor: 'pointer', fontFamily: 'IBM Plex Sans',
        }}>
          ? AJUDA
        </button>
      </div>
    </div>
  )
}
