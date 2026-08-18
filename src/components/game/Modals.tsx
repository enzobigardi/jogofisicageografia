import { useState } from 'react'
import { useGame, QUESTIONS, REGIONS, POWER_PLANTS, TECHNOLOGIES, COUNTRIES, GLOBAL_EVENTS } from '../../game/GameContext'
import type { Question } from '../../game/types'

// ── Question Component ──

interface QuestionProps {
  question: Question
  onResult: (correct: boolean) => void
}

function QuestionPanel({ question, onResult }: QuestionProps) {
  const [selected, setSelected] = useState<number | null>(null)
  const [confirmed, setConfirmed] = useState(false)

  function confirm() {
    if (selected === null) return
    setConfirmed(true)
  }

  const correct = selected === question.correctIndex
  const subjectColor = question.subject === 'fisica' ? '#60a5fa' : '#4ade80'

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, alignItems: 'center' }}>
        <span style={{
          fontSize: 10, padding: '2px 8px', borderRadius: 4,
          background: subjectColor + '18', color: subjectColor,
          fontFamily: 'JetBrains Mono', letterSpacing: '0.05em',
        }}>
          {question.subject.toUpperCase()} · {question.difficulty.toUpperCase()}
        </span>
      </div>

      <p style={{ fontSize: 14, color: '#d0e8d8', lineHeight: 1.6, marginBottom: 16 }}>{question.text}</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
        {question.options.map((opt, i) => {
          let bg = 'rgba(208,232,216,0.04)'
          let border = 'rgba(208,232,216,0.12)'
          let color = 'rgba(208,232,216,0.8)'
          if (selected === i) {
            bg = 'rgba(0,200,130,0.1)'; border = 'rgba(0,200,130,0.4)'; color = '#d0e8d8'
          }
          if (confirmed) {
            if (i === question.correctIndex) { bg = 'rgba(74,222,128,0.15)'; border = '#4ade80'; color = '#4ade80' }
            else if (i === selected && !correct) { bg = 'rgba(248,113,113,0.15)'; border = '#f87171'; color = '#f87171' }
          }
          return (
            <button key={i}
              onClick={() => !confirmed && setSelected(i)}
              className="q-option"
              style={{
                textAlign: 'left', padding: '10px 14px', borderRadius: 8,
                background: bg, border: `1px solid ${border}`, color,
                fontFamily: 'IBM Plex Sans', fontSize: 13, cursor: confirmed ? 'default' : 'pointer',
                transition: 'all 0.1s',
              }}>
              <span style={{ fontFamily: 'JetBrains Mono', marginRight: 8, opacity: 0.5 }}>
                {String.fromCharCode(65 + i)})
              </span>
              {opt}
            </button>
          )
        })}
      </div>

      {!confirmed ? (
        <button onClick={confirm} disabled={selected === null}
          style={{
            width: '100%', padding: '11px', borderRadius: 8,
            background: selected !== null ? 'rgba(0,200,130,0.15)' : 'rgba(0,200,130,0.05)',
            border: `1px solid ${selected !== null ? 'rgba(0,200,130,0.4)' : 'rgba(0,200,130,0.1)'}`,
            color: selected !== null ? '#00c882' : 'rgba(208,232,216,0.3)',
            fontFamily: 'Rajdhani', fontSize: 15, fontWeight: 700, cursor: selected !== null ? 'pointer' : 'not-allowed',
          }}>
          CONFIRMAR RESPOSTA
        </button>
      ) : (
        <div>
          <div style={{
            padding: '12px 14px', borderRadius: 8, marginBottom: 12,
            background: correct ? 'rgba(74,222,128,0.1)' : 'rgba(248,113,113,0.1)',
            border: `1px solid ${correct ? 'rgba(74,222,128,0.3)' : 'rgba(248,113,113,0.3)'}`,
          }}>
            <div style={{ fontFamily: 'Rajdhani', fontSize: 16, fontWeight: 700, color: correct ? '#4ade80' : '#f87171', marginBottom: 4 }}>
              {correct ? '✓ CORRETO!' : '✗ INCORRETO'}
            </div>
            <p style={{ margin: 0, fontSize: 12, color: 'rgba(208,232,216,0.7)', lineHeight: 1.5 }}>{question.explanation}</p>
          </div>
          <button onClick={() => onResult(correct)}
            style={{
              width: '100%', padding: '11px', borderRadius: 8,
              background: correct ? 'rgba(0,200,130,0.15)' : 'rgba(248,113,113,0.1)',
              border: `1px solid ${correct ? 'rgba(0,200,130,0.4)' : 'rgba(248,113,113,0.3)'}`,
              color: correct ? '#00c882' : '#f87171',
              fontFamily: 'Rajdhani', fontSize: 14, fontWeight: 700, cursor: 'pointer',
            }}>
            {correct ? 'CONTINUAR →' : 'ENTENDIDO — PRÓXIMO TURNO →'}
          </button>
        </div>
      )}
    </div>
  )
}

// ── Modal shell ──

function Modal({ title, icon, onClose, children, width = 560 }: {
  title: string; icon: string; onClose: () => void; children: React.ReactNode; width?: number
}) {
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" style={{ width: '100%', maxWidth: width }}>
        <div style={{
          padding: '16px 20px', borderBottom: '1px solid rgba(0,200,130,0.1)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div style={{ fontFamily: 'Rajdhani', fontSize: 18, fontWeight: 700, color: '#d0e8d8' }}>
            <span style={{ marginRight: 8 }}>{icon}</span>{title}
          </div>
          <button onClick={onClose} style={{
            background: 'none', border: 'none', color: 'rgba(208,232,216,0.4)',
            fontSize: 18, cursor: 'pointer', padding: '0 4px',
          }}>✕</button>
        </div>
        <div style={{ padding: '20px' }}>{children}</div>
      </div>
    </div>
  )
}

// ── Event Modal ──

export function EventModal() {
  const { state, dispatch } = useGame()
  const event = GLOBAL_EVENTS.find(e => e.id === state.activeEventId)
  if (!event) return null

  return (
    <div className="modal-overlay">
      <div className="modal-box" style={{ width: '100%', maxWidth: 480, textAlign: 'center' }}>
        <div style={{ padding: '32px 28px' }}>
          <div style={{ fontSize: 10, letterSpacing: '0.25em', color: 'rgba(208,232,216,0.4)', marginBottom: 16, fontFamily: 'JetBrains Mono' }}>
            EVENTO GLOBAL — RODADA {state.round}
          </div>
          <div style={{ fontSize: 56, marginBottom: 16 }}>{event.icon}</div>
          <h2 style={{ fontFamily: 'Rajdhani', fontSize: 28, fontWeight: 700, color: '#d0e8d8', margin: '0 0 12px' }}>
            {event.name}
          </h2>
          <p style={{ fontSize: 13, color: 'rgba(208,232,216,0.6)', lineHeight: 1.6, marginBottom: 16 }}>
            {event.description}
          </p>
          <div style={{
            padding: '12px 16px', borderRadius: 10,
            background: 'rgba(250,204,21,0.08)', border: '1px solid rgba(250,204,21,0.2)',
            fontSize: 13, color: '#facc15', lineHeight: 1.5, marginBottom: 24,
          }}>
            ⚡ {event.effectText}
          </div>
          <button onClick={() => dispatch({ type: 'APPLY_EVENT' })}
            style={{
              width: '100%', padding: '13px', borderRadius: 10,
              background: 'rgba(0,200,130,0.15)', border: '1px solid rgba(0,200,130,0.4)',
              color: '#00c882', fontFamily: 'Rajdhani', fontSize: 16, fontWeight: 700, cursor: 'pointer',
            }}>
            COMEÇAR RODADA →
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Resolution Modal ──

export function ResolutionModal() {
  const { state, dispatch } = useGame()
  if (!state.showResolution || state.phase === 'GAME_OVER') return null

  return (
    <div className="modal-overlay">
      <div className="modal-box" style={{ width: '100%', maxWidth: 520 }}>
        <div style={{ padding: '20px' }}>
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <div style={{ fontSize: 10, letterSpacing: '0.2em', color: 'rgba(208,232,216,0.4)', fontFamily: 'JetBrains Mono', marginBottom: 8 }}>
              RESOLUÇÃO MUNDIAL — RODADA {state.round}
            </div>
            <h2 style={{ fontFamily: 'Rajdhani', fontSize: 24, color: '#d0e8d8', margin: 0 }}>Fim da Rodada</h2>
          </div>
          <div style={{ maxHeight: 320, overflowY: 'auto', marginBottom: 16 }}>
            {state.resolutionEntries.map((entry, i) => (
              <div key={i} style={{
                padding: '7px 10px', borderRadius: 6, marginBottom: 5,
                background: 'rgba(208,232,216,0.03)', fontSize: 12,
                color: entry.includes('⚠') || entry.includes('💥') ? '#f87171'
                  : entry.includes('✅') || entry.includes('🌱') ? '#4ade80'
                    : 'rgba(208,232,216,0.6)',
                borderLeft: `2px solid ${entry.includes('⚠') || entry.includes('💥') ? '#f87171' : 'rgba(0,200,130,0.2)'}`,
              }}>
                {entry}
              </div>
            ))}
          </div>
          <div style={{
            padding: '10px', borderRadius: 8, marginBottom: 16, textAlign: 'center',
            background: state.globalStability > 60 ? 'rgba(74,222,128,0.06)' : state.globalStability > 30 ? 'rgba(250,204,21,0.06)' : 'rgba(248,113,113,0.08)',
            border: `1px solid rgba(0,200,130,0.15)`,
          }}>
            <div style={{ fontSize: 11, color: 'rgba(208,232,216,0.4)', marginBottom: 4 }}>Estabilidade Global</div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 20, color: state.globalStability > 60 ? '#4ade80' : state.globalStability > 30 ? '#facc15' : '#f87171' }}>
              {state.globalStability}/100
            </div>
          </div>
          <button onClick={() => dispatch({ type: 'CONFIRM_RESOLUTION' })}
            style={{
              width: '100%', padding: '12px', borderRadius: 10,
              background: 'rgba(0,200,130,0.15)', border: '1px solid rgba(0,200,130,0.4)',
              color: '#00c882', fontFamily: 'Rajdhani', fontSize: 16, fontWeight: 700, cursor: 'pointer',
            }}>
            PRÓXIMA RODADA →
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Build Modal ──

export function BuildModal({ onClose }: { onClose: () => void }) {
  const { state, dispatch, currentPlayer } = useGame()
  const [selected, setSelected] = useState<string | null>(null)
  const [showQuestion, setShowQuestion] = useState(false)

  if (!currentPlayer) return null
  const plant = POWER_PLANTS.find(p => p.id === selected)

  function canBuild(p: typeof POWER_PLANTS[0]) {
    const cost = p.cost - (currentPlayer!.countryId === 'brasil' && p.id === 'hidreletrica' ? 2 : 0)
      - (currentPlayer!.countryId === 'china' && p.id === 'solar' ? 2 : 0)
    if (currentPlayer!.resources.dinheiro < cost) return false
    if (currentPlayer!.indicators.tecnologia < p.minTechnology) return false
    if (p.resourceRequired && currentPlayer!.resources[p.resourceRequired] < p.resourceCost) return false
    if (currentPlayer!.builtPlants.includes(p.id)) return false
    return true
  }

  function getQuestion() {
    const physicsQs = QUESTIONS.filter(q => q.subject === 'fisica')
    return physicsQs[Math.floor(Math.random() * physicsQs.length)]
  }

  if (showQuestion && plant) {
    const q = getQuestion()
    return (
      <Modal title={`Desafio de Física — ${plant.name}`} icon={plant.icon} onClose={onClose}>
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 11, color: 'rgba(208,232,216,0.4)', marginBottom: 8 }}>
            Cadeia de transformação: {plant.transformChain.join(' → ')}
          </div>
        </div>
        <QuestionPanel question={q} onResult={(correct) => {
          dispatch({ type: 'BUILD_PLANT', plantId: plant.id, questionCorrect: correct })
          onClose()
        }} />
      </Modal>
    )
  }

  return (
    <Modal title="CONSTRUIR USINA" icon="🏗" onClose={onClose} width={680}>
      <p style={{ fontSize: 12, color: 'rgba(208,232,216,0.4)', marginBottom: 16 }}>
        Selecione uma fonte de energia. A construção requer um Desafio de Física.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
        {POWER_PLANTS.map(p => {
          const canB = canBuild(p)
          const already = currentPlayer.builtPlants.includes(p.id)
          const cost = p.cost - (currentPlayer.countryId === 'brasil' && p.id === 'hidreletrica' ? 2 : 0)
            - (currentPlayer.countryId === 'china' && p.id === 'solar' ? 2 : 0)
          const isSelected = selected === p.id

          return (
            <button key={p.id}
              onClick={() => canB && setSelected(p.id)}
              disabled={!canB}
              style={{
                textAlign: 'left', padding: '12px', borderRadius: 10,
                background: isSelected ? 'rgba(0,200,130,0.12)' : 'rgba(208,232,216,0.02)',
                border: `1px solid ${isSelected ? 'rgba(0,200,130,0.5)' : 'rgba(208,232,216,0.08)'}`,
                opacity: canB ? 1 : 0.4, cursor: canB ? 'pointer' : 'not-allowed',
                transition: 'all 0.15s',
              }}>
              <div style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
                <span style={{ fontSize: 20 }}>{p.icon}</span>
                <div>
                  <div style={{ fontFamily: 'Rajdhani', fontSize: 13, fontWeight: 600, color: '#d0e8d8' }}>{p.name}</div>
                  <div style={{ fontSize: 10, color: 'rgba(208,232,216,0.4)' }}>Tec mín: {p.minTechnology}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', fontSize: 10 }}>
                <span style={{ color: '#facc15' }}>💰{cost}</span>
                <span style={{ color: '#4ade80' }}>⚡+{p.energyOutput}</span>
                <span style={{ color: p.sustainabilityImpact >= 0 ? '#4ade80' : '#f87171' }}>
                  🌱{p.sustainabilityImpact >= 0 ? '+' : ''}{p.sustainabilityImpact}
                </span>
                {p.resourceRequired && <span style={{ color: '#a78bfa' }}>📦{p.resourceCost} {p.resourceRequired}</span>}
              </div>
              {p.isRenewable && <div style={{ fontSize: 9, color: '#34d399', marginTop: 4 }}>✓ Renovável</div>}
              {already && <div style={{ fontSize: 9, color: '#facc15', marginTop: 4 }}>✓ Já construída</div>}
              <div style={{ fontSize: 10, color: 'rgba(208,232,216,0.4)', marginTop: 6, lineHeight: 1.4 }}>{p.description.slice(0, 60)}...</div>
            </button>
          )
        })}
      </div>
      {selected && (
        <button onClick={() => setShowQuestion(true)}
          style={{
            width: '100%', padding: '12px', borderRadius: 10,
            background: 'rgba(0,200,130,0.15)', border: '1px solid rgba(0,200,130,0.4)',
            color: '#00c882', fontFamily: 'Rajdhani', fontSize: 15, fontWeight: 700, cursor: 'pointer',
          }}>
          ⚛️ RESPONDER DESAFIO DE FÍSICA →
        </button>
      )}
    </Modal>
  )
}

// ── Explore Modal ──

export function ExploreModal({ onClose }: { onClose: () => void }) {
  const { state, dispatch, currentPlayer } = useGame()
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [showQuestion, setShowQuestion] = useState(false)

  if (!currentPlayer) return null

  const region = REGIONS.find(r => r.id === selectedRegion)

  if (showQuestion && region) {
    const q = QUESTIONS.find(q => q.id === region.questionId) ?? QUESTIONS.filter(q => q.subject === 'geografia')[0]
    return (
      <Modal title={`Explorar — ${region.name}`} icon={region.icon} onClose={onClose}>
        <div style={{ marginBottom: 14, padding: '10px', borderRadius: 8, background: 'rgba(74,222,128,0.06)', border: '1px solid rgba(74,222,128,0.15)' }}>
          <div style={{ fontSize: 11, color: '#4ade80', marginBottom: 4 }}>Se acertar:</div>
          <div style={{ fontSize: 12, color: 'rgba(208,232,216,0.6)' }}>{region.opportunity}</div>
        </div>
        <QuestionPanel question={q} onResult={(correct) => {
          dispatch({ type: 'EXPLORE_REGION', regionId: region.id, questionCorrect: correct })
          onClose()
        }} />
      </Modal>
    )
  }

  return (
    <Modal title="EXPLORAR REGIÃO" icon="🗺" onClose={onClose} width={600}>
      <p style={{ fontSize: 12, color: 'rgba(208,232,216,0.4)', marginBottom: 16 }}>
        Selecione uma região para explorar. Responder corretamente à questão de Geografia libera recursos e oportunidades.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 16 }}>
        {REGIONS.map(r => {
          const explored = currentPlayer.exploredRegions.includes(r.id)
          const isSelected = selectedRegion === r.id
          return (
            <button key={r.id}
              onClick={() => setSelectedRegion(r.id)}
              style={{
                textAlign: 'left', padding: '12px', borderRadius: 10,
                background: isSelected ? 'rgba(79,209,197,0.1)' : explored ? 'rgba(74,222,128,0.04)' : 'rgba(208,232,216,0.02)',
                border: `1px solid ${isSelected ? 'rgba(79,209,197,0.5)' : explored ? 'rgba(74,222,128,0.2)' : 'rgba(208,232,216,0.08)'}`,
                cursor: 'pointer', transition: 'all 0.15s',
              }}>
              <div style={{ fontSize: 20, marginBottom: 4 }}>{r.icon}</div>
              <div style={{ fontFamily: 'Rajdhani', fontSize: 13, fontWeight: 600, color: explored ? '#4ade80' : '#d0e8d8', marginBottom: 4 }}>
                {r.name} {explored ? '✓' : ''}
              </div>
              <div style={{ fontSize: 10, color: 'rgba(208,232,216,0.4)', lineHeight: 1.4, marginBottom: 6 }}>
                {r.description.slice(0, 80)}...
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {Object.entries(r.resources).map(([k, v]) => (
                  <span key={k} style={{ fontSize: 10, color: '#4ade80' }}>+{v} {k}</span>
                ))}
              </div>
            </button>
          )
        })}
      </div>
      {selectedRegion && (
        <button onClick={() => setShowQuestion(true)}
          style={{
            width: '100%', padding: '12px', borderRadius: 10,
            background: 'rgba(74,222,128,0.12)', border: '1px solid rgba(74,222,128,0.35)',
            color: '#4ade80', fontFamily: 'Rajdhani', fontSize: 15, fontWeight: 700, cursor: 'pointer',
          }}>
          🌍 RESPONDER QUESTÃO DE GEOGRAFIA →
        </button>
      )}
    </Modal>
  )
}

// ── Research Modal ──

export function ResearchModal({ onClose }: { onClose: () => void }) {
  const { state, dispatch, currentPlayer } = useGame()
  const [selected, setSelected] = useState<string | null>(null)
  const [showQuestion, setShowQuestion] = useState(false)

  if (!currentPlayer) return null

  function canResearch(t: typeof TECHNOLOGIES[0]) {
    if (currentPlayer!.researchedTechs.includes(t.id)) return false
    if (currentPlayer!.indicators.tecnologia < t.minTechnology) return false
    const cost = t.cost - (currentPlayer!.countryId === 'eua' ? 2 : 0) - (currentPlayer!.countryId === 'alemanha' ? 1 : 0)
    if (currentPlayer!.resources.dinheiro < cost) return false
    if (t.requiredTechs.some(req => !currentPlayer!.researchedTechs.includes(req))) return false
    return true
  }

  const tech = TECHNOLOGIES.find(t => t.id === selected)

  if (showQuestion && tech) {
    const q = QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)]
    return (
      <Modal title={`Pesquisar — ${tech.name}`} icon={tech.icon} onClose={onClose}>
        <div style={{ padding: '10px', borderRadius: 8, background: 'rgba(96,165,250,0.06)', border: '1px solid rgba(96,165,250,0.15)', marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: '#60a5fa', marginBottom: 4 }}>Se acertar:</div>
          <div style={{ fontSize: 12, color: 'rgba(208,232,216,0.6)' }}>{tech.benefit}</div>
        </div>
        <QuestionPanel question={q} onResult={(correct) => {
          dispatch({ type: 'RESEARCH_TECH', techId: tech.id, questionCorrect: correct })
          onClose()
        }} />
      </Modal>
    )
  }

  return (
    <Modal title="PESQUISAR TECNOLOGIA" icon="🔬" onClose={onClose} width={640}>
      <p style={{ fontSize: 12, color: 'rgba(208,232,216,0.4)', marginBottom: 16 }}>
        Tecnologias aumentam eficiência e capacidade. Requerem nível mínimo de Tecnologia e dinheiro.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
        {TECHNOLOGIES.map(t => {
          const canR = canResearch(t)
          const already = currentPlayer.researchedTechs.includes(t.id)
          const cost = t.cost - (currentPlayer.countryId === 'eua' ? 2 : 0) - (currentPlayer.countryId === 'alemanha' ? 1 : 0)
          const isSelected = selected === t.id

          return (
            <button key={t.id}
              onClick={() => canR && setSelected(t.id)}
              disabled={!canR}
              style={{
                textAlign: 'left', padding: '12px 16px', borderRadius: 10,
                background: isSelected ? 'rgba(96,165,250,0.1)' : already ? 'rgba(74,222,128,0.05)' : 'rgba(208,232,216,0.02)',
                border: `1px solid ${isSelected ? 'rgba(96,165,250,0.5)' : already ? 'rgba(74,222,128,0.2)' : 'rgba(208,232,216,0.08)'}`,
                opacity: canR ? 1 : 0.4, cursor: canR ? 'pointer' : 'not-allowed',
                transition: 'all 0.15s',
              }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 22, flexShrink: 0 }}>{t.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontFamily: 'Rajdhani', fontSize: 15, fontWeight: 600, color: already ? '#4ade80' : '#d0e8d8' }}>
                      {t.name} {already ? '✓' : ''}
                    </span>
                    <div style={{ display: 'flex', gap: 8, fontSize: 11 }}>
                      <span style={{ color: '#facc15', fontFamily: 'JetBrains Mono' }}>💰{cost}</span>
                      <span style={{ color: '#60a5fa', fontFamily: 'JetBrains Mono' }}>🔬+{t.technologyGain}</span>
                      <span style={{ color: 'rgba(208,232,216,0.4)' }}>Tec≥{t.minTechnology}</span>
                    </div>
                  </div>
                  <div style={{ fontSize: 11, color: '#60a5fa', marginBottom: 3 }}>{t.benefit}</div>
                  <div style={{ fontSize: 10, color: 'rgba(208,232,216,0.35)' }}>{t.description}</div>
                  {t.requiredTechs.length > 0 && (
                    <div style={{ fontSize: 10, color: 'rgba(208,232,216,0.4)', marginTop: 3 }}>
                      Requer: {t.requiredTechs.join(', ')}
                    </div>
                  )}
                </div>
              </div>
            </button>
          )
        })}
      </div>
      {selected && (
        <button onClick={() => setShowQuestion(true)}
          style={{
            width: '100%', padding: '12px', borderRadius: 10,
            background: 'rgba(96,165,250,0.12)', border: '1px solid rgba(96,165,250,0.35)',
            color: '#60a5fa', fontFamily: 'Rajdhani', fontSize: 15, fontWeight: 700, cursor: 'pointer',
          }}>
          🔬 RESPONDER QUESTÃO DE PESQUISA →
        </button>
      )}
    </Modal>
  )
}

// ── Negotiate Modal ──

export function NegotiateModal({ onClose }: { onClose: () => void }) {
  const { state, dispatch, currentPlayer } = useGame()
  const [targetId, setTargetId] = useState<number | null>(null)
  const [offer, setOffer] = useState<Record<string, number>>({})
  const [request, setRequest] = useState<Record<string, number>>({})
  const [contractRounds, setContractRounds] = useState(0)
  const [phase, setPhase] = useState<'compose' | 'waiting' | 'result'>('compose')

  if (!currentPlayer) return null

  const otherPlayers = state.players.filter(p => p.id !== currentPlayer.id)
  const target = otherPlayers.find(p => p.id === targetId)

  const tradeableKeys = ['dinheiro', 'petroleo', 'gas', 'carvao', 'uranio', 'biomassa', 'litio', 'cobalto', 'niquel', 'terrasRaras'] as const

  function submit() {
    if (!target) return
    const neg = {
      fromPlayerId: currentPlayer.id,
      toPlayerId: target.id,
      offer: Object.fromEntries(Object.entries(offer).filter(([, v]) => v > 0)) as any,
      request: Object.fromEntries(Object.entries(request).filter(([, v]) => v > 0)) as any,
      contractRounds,
      phase: 'responding' as const,
      accepted: null,
    }
    dispatch({ type: 'START_NEGOTIATION', neg })
    setPhase('waiting')
  }

  if (phase === 'waiting') {
    return (
      <Modal title="AGUARDANDO RESPOSTA" icon="💼" onClose={onClose}>
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div style={{ fontSize: 13, color: 'rgba(208,232,216,0.6)', marginBottom: 20 }}>
            <span style={{ color: '#d0e8d8' }}>{target?.name}</span>, você recebeu uma proposta.<br />
            Analise cuidadosamente antes de responder.
          </div>
          <div style={{ background: 'rgba(208,232,216,0.04)', borderRadius: 10, padding: '16px', marginBottom: 20, textAlign: 'left' }}>
            <div style={{ fontSize: 12, color: 'rgba(208,232,216,0.4)', marginBottom: 8 }}>Proposta de {currentPlayer.name}:</div>
            <div style={{ fontSize: 13, color: '#4ade80' }}>
              Oferece: {Object.entries(offer).filter(([, v]) => v > 0).map(([k, v]) => `${v} ${k}`).join(', ') || 'nada'}
            </div>
            <div style={{ fontSize: 13, color: '#f87171', marginTop: 4 }}>
              Solicita: {Object.entries(request).filter(([, v]) => v > 0).map(([k, v]) => `${v} ${k}`).join(', ') || 'nada'}
            </div>
            {contractRounds > 0 && <div style={{ fontSize: 12, color: '#a78bfa', marginTop: 4 }}>Contrato: {contractRounds} rodadas</div>}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={() => { dispatch({ type: 'RESPOND_NEGOTIATION', accepted: true }); setPhase('result') }}
              style={{
                flex: 1, padding: '11px', borderRadius: 8,
                background: 'rgba(74,222,128,0.12)', border: '1px solid rgba(74,222,128,0.3)',
                color: '#4ade80', fontFamily: 'Rajdhani', fontSize: 14, fontWeight: 700, cursor: 'pointer',
              }}>
              ✓ ACEITAR
            </button>
            <button onClick={() => { dispatch({ type: 'RESPOND_NEGOTIATION', accepted: false }); setPhase('result') }}
              style={{
                flex: 1, padding: '11px', borderRadius: 8,
                background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.3)',
                color: '#f87171', fontFamily: 'Rajdhani', fontSize: 14, fontWeight: 700, cursor: 'pointer',
              }}>
              ✗ RECUSAR
            </button>
          </div>
        </div>
      </Modal>
    )
  }

  if (phase === 'result' && state.negotiation) {
    const accepted = state.negotiation.accepted
    return (
      <Modal title="RESULTADO DA NEGOCIAÇÃO" icon="💼" onClose={() => { dispatch({ type: 'FINALIZE_NEGOTIATION' }); onClose() }}>
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>{accepted ? '🤝' : '❌'}</div>
          <h3 style={{ fontFamily: 'Rajdhani', fontSize: 22, color: accepted ? '#4ade80' : '#f87171', margin: '0 0 12px' }}>
            {accepted ? 'ACORDO ASSINADO!' : 'PROPOSTA RECUSADA'}
          </h3>
          <p style={{ fontSize: 13, color: 'rgba(208,232,216,0.6)' }}>
            {accepted
              ? `Recursos transferidos entre ${currentPlayer.name} e ${target?.name}. ${contractRounds > 0 ? `Contrato ativo por ${contractRounds} rodadas.` : ''}`
              : 'A proposta foi recusada. Nenhum recurso foi transferido.'}
          </p>
          {accepted && <div style={{ fontSize: 12, color: '#a78bfa', marginTop: 8 }}>+1 Diplomacia para ambos os países</div>}
          <button onClick={() => { dispatch({ type: 'FINALIZE_NEGOTIATION' }); onClose() }}
            style={{
              marginTop: 20, padding: '11px 32px', borderRadius: 8,
              background: 'rgba(0,200,130,0.12)', border: '1px solid rgba(0,200,130,0.3)',
              color: '#00c882', fontFamily: 'Rajdhani', fontSize: 14, fontWeight: 700, cursor: 'pointer',
            }}>
            FECHAR
          </button>
        </div>
      </Modal>
    )
  }

  return (
    <Modal title="MESA DE NEGOCIAÇÃO" icon="💼" onClose={onClose} width={600}>
      <p style={{ fontSize: 12, color: 'rgba(208,232,216,0.4)', marginBottom: 16 }}>
        Selecione um país e defina a oferta. O outro jogador poderá aceitar ou recusar.
      </p>

      {/* Target selection */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: 'rgba(208,232,216,0.4)', marginBottom: 8 }}>NEGOCIAR COM:</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {otherPlayers.map(p => {
            const c = COUNTRIES.find(co => co.id === p.countryId)!
            return (
              <button key={p.id}
                onClick={() => setTargetId(p.id)}
                style={{
                  padding: '8px 14px', borderRadius: 8,
                  background: targetId === p.id ? c.color + '20' : 'rgba(208,232,216,0.03)',
                  border: `1px solid ${targetId === p.id ? c.color + '50' : 'rgba(208,232,216,0.08)'}`,
                  color: targetId === p.id ? c.color : 'rgba(208,232,216,0.6)',
                  fontFamily: 'Rajdhani', fontSize: 13, fontWeight: 600, cursor: 'pointer',
                }}>
                {c.flag} {p.name}
              </button>
            )
          })}
        </div>
      </div>

      {targetId !== null && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            {[
              { label: 'SUA OFERTA (você dá)', side: offer, setSide: setOffer, color: '#f87171' },
              { label: 'VOCÊ SOLICITA (você recebe)', side: request, setSide: setRequest, color: '#4ade80' },
            ].map(({ label, side, setSide, color }) => (
              <div key={label}>
                <div style={{ fontSize: 11, color, marginBottom: 8, letterSpacing: '0.06em' }}>{label}</div>
                {tradeableKeys.map(k => (
                  <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                    <span style={{ fontSize: 11, color: 'rgba(208,232,216,0.5)', width: 80, flexShrink: 0 }}>{k}</span>
                    <input type="number" min={0} max={10} value={side[k] ?? 0}
                      onChange={e => setSide(s => ({ ...s, [k]: parseInt(e.target.value) || 0 }))}
                      style={{
                        width: 50, padding: '3px 6px', background: 'rgba(208,232,216,0.05)',
                        border: '1px solid rgba(208,232,216,0.15)', borderRadius: 5,
                        color: '#d0e8d8', fontFamily: 'JetBrains Mono', fontSize: 12, outline: 'none',
                      }}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, color: 'rgba(208,232,216,0.4)', marginBottom: 6 }}>
              TIPO DE ACORDO:
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => setContractRounds(0)} style={{
                padding: '6px 12px', borderRadius: 6, fontSize: 11,
                background: contractRounds === 0 ? 'rgba(0,200,130,0.12)' : 'rgba(208,232,216,0.03)',
                border: `1px solid ${contractRounds === 0 ? 'rgba(0,200,130,0.3)' : 'rgba(208,232,216,0.08)'}`,
                color: contractRounds === 0 ? '#00c882' : 'rgba(208,232,216,0.5)', cursor: 'pointer',
                fontFamily: 'IBM Plex Sans',
              }}>Troca imediata</button>
              {[1, 2, 3].map(r => (
                <button key={r} onClick={() => setContractRounds(r)} style={{
                  padding: '6px 12px', borderRadius: 6, fontSize: 11,
                  background: contractRounds === r ? 'rgba(167,139,250,0.12)' : 'rgba(208,232,216,0.03)',
                  border: `1px solid ${contractRounds === r ? 'rgba(167,139,250,0.3)' : 'rgba(208,232,216,0.08)'}`,
                  color: contractRounds === r ? '#a78bfa' : 'rgba(208,232,216,0.5)', cursor: 'pointer',
                  fontFamily: 'IBM Plex Sans',
                }}>Contrato {r}x</button>
              ))}
            </div>
          </div>

          <button onClick={submit}
            style={{
              width: '100%', padding: '12px', borderRadius: 10,
              background: 'rgba(0,200,130,0.12)', border: '1px solid rgba(0,200,130,0.35)',
              color: '#00c882', fontFamily: 'Rajdhani', fontSize: 15, fontWeight: 700, cursor: 'pointer',
            }}>
            ENVIAR PROPOSTA →
          </button>
        </>
      )}
    </Modal>
  )
}

// ── Diplomacy Modal ──

export function DiplomacyModal({ onClose }: { onClose: () => void }) {
  const { state, dispatch, currentPlayer } = useGame()
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [done, setDone] = useState(false)

  if (!currentPlayer) return null

  const levels = ['none', 'trade', 'freeZone', 'customs', 'commonMarket']
  const levelLabels: Record<string, string> = {
    none: 'Sem acordo', trade: 'Acordo Comercial', freeZone: 'Zona de Livre Comércio',
    customs: 'União Aduaneira', commonMarket: 'Mercado Comum',
  }
  const levelDesc: Record<string, string> = {
    none: 'Nenhum vínculo econômico estabelecido.',
    trade: 'Reduz custos de negociação em 1. Mútua +1 Diplomacia.',
    freeZone: 'Tarifas eliminadas. -2 custo em negociações. Projetos conjuntos.',
    customs: 'Política comercial comum. -3 negociação. Compartilhamento de tecnologia básica.',
    commonMarket: 'Máxima integração. -4 custo. Acesso às tecnologias do parceiro. Crises parcialmente compartilhadas.',
  }

  const otherPlayers = state.players.filter(p => p.id !== currentPlayer.id)

  function propose() {
    if (selectedId === null) return
    dispatch({ type: 'PROPOSE_DIPLOMACY', fromId: currentPlayer.id, toId: selectedId })
    setDone(true)
  }

  return (
    <Modal title="DIPLOMACIA" icon="🤝" onClose={onClose} width={580}>
      {done ? (
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🤝</div>
          <h3 style={{ fontFamily: 'Rajdhani', fontSize: 22, color: '#4ade80', margin: '0 0 12px' }}>ACORDO ELEVADO!</h3>
          <p style={{ fontSize: 13, color: 'rgba(208,232,216,0.6)' }}>Relação diplomática aprofundada com sucesso. +1 Diplomacia para ambos os países.</p>
          <button onClick={onClose} style={{
            marginTop: 20, padding: '11px 32px', borderRadius: 8,
            background: 'rgba(0,200,130,0.12)', border: '1px solid rgba(0,200,130,0.3)',
            color: '#00c882', fontFamily: 'Rajdhani', fontSize: 14, fontWeight: 700, cursor: 'pointer',
          }}>FECHAR</button>
        </div>
      ) : (
        <>
          <p style={{ fontSize: 12, color: 'rgba(208,232,216,0.4)', marginBottom: 16 }}>
            Proponha aprofundar relações com outro país. Os benefícios aumentam com o nível de integração, mas crises também podem ser compartilhadas.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
            {otherPlayers.map(p => {
              const currentLevel = currentPlayer.diplomaticRelations[p.id] ?? 'none'
              const currentIdx = levels.indexOf(currentLevel)
              const isMax = currentIdx >= levels.length - 1
              const nextLevel = isMax ? null : levels[currentIdx + 1]
              const country = COUNTRIES.find(c => c.id === p.countryId)!

              return (
                <button key={p.id}
                  onClick={() => !isMax && setSelectedId(p.id)}
                  disabled={isMax}
                  style={{
                    textAlign: 'left', padding: '14px', borderRadius: 10,
                    background: selectedId === p.id ? country.color + '15' : 'rgba(208,232,216,0.02)',
                    border: `1px solid ${selectedId === p.id ? country.color + '50' : 'rgba(208,232,216,0.08)'}`,
                    opacity: isMax ? 0.5 : 1, cursor: isMax ? 'not-allowed' : 'pointer',
                  }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontFamily: 'Rajdhani', fontSize: 15, fontWeight: 600, color: country.color }}>
                      {country.flag} {p.name} ({country.name})
                    </span>
                    <span style={{ fontSize: 11, color: 'rgba(208,232,216,0.4)' }}>
                      Atual: {levelLabels[currentLevel]}
                    </span>
                  </div>
                  {nextLevel && (
                    <div style={{ fontSize: 11, color: '#a78bfa' }}>
                      → Próximo: <strong>{levelLabels[nextLevel]}</strong> — {levelDesc[nextLevel]}
                    </div>
                  )}
                  {isMax && <div style={{ fontSize: 11, color: '#4ade80' }}>✓ Integração máxima alcançada</div>}
                </button>
              )
            })}
          </div>

          <div style={{ marginBottom: 16, padding: '10px 12px', borderRadius: 8, background: 'rgba(167,139,250,0.05)', border: '1px solid rgba(167,139,250,0.12)' }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: '#a78bfa', marginBottom: 6 }}>Níveis de Integração Econômica:</div>
            {levels.filter(l => l !== 'none').map(l => (
              <div key={l} style={{ fontSize: 10, color: 'rgba(208,232,216,0.5)', marginBottom: 3 }}>
                <span style={{ color: '#a78bfa' }}>▸ {levelLabels[l]}:</span> {levelDesc[l]}
              </div>
            ))}
          </div>

          {selectedId !== null && (
            <button onClick={propose}
              style={{
                width: '100%', padding: '12px', borderRadius: 10,
                background: 'rgba(167,139,250,0.12)', border: '1px solid rgba(167,139,250,0.35)',
                color: '#a78bfa', fontFamily: 'Rajdhani', fontSize: 15, fontWeight: 700, cursor: 'pointer',
              }}>
              🤝 PROPOR ACORDO DIPLOMÁTICO →
            </button>
          )}
        </>
      )}
    </Modal>
  )
}

// ── Help Modal ──

export function HelpModal({ onClose }: { onClose: () => void }) {
  return (
    <Modal title="AJUDA RÁPIDA" icon="❓" onClose={onClose} width={500}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[
          { icon: '⚡', title: '2 Ações por turno', text: 'Cada turno tem 2 Pontos de Ação. Cada ação consome 1 ponto, mesmo que falhe.' },
          { icon: '🗺', title: 'Explorar', text: 'Acessa regiões para obter recursos. Requer questão de Geografia.' },
          { icon: '🏗', title: 'Construir', text: 'Constrói usinas para aumentar produção. Requer questão de Física e dinheiro.' },
          { icon: '🔬', title: 'Pesquisar', text: 'Desenvolve tecnologias que melhoram eficiência. Requer questão e nível de Tecnologia.' },
          { icon: '💼', title: 'Negociar', text: 'Troca recursos com outros jogadores. Aceito ou recusado imediatamente.' },
          { icon: '🤝', title: 'Diplomacia', text: 'Aprofunda relações (Comercial → ZLC → UA → Mercado Comum). Reduz custos.' },
          { icon: '⚠️', title: 'Déficit Energético', text: 'Produção < Demanda → -2 Economia. Dois déficits seguidos = Blackout → -4 Economia + -5 Estabilidade.' },
          { icon: '🌍', title: 'Estabilidade Global', text: 'Se chegar a 0, TODOS perdem. Coopere para mantê-la acima de zero.' },
        ].map(h => (
          <div key={h.title} style={{ display: 'flex', gap: 10, padding: '10px', background: 'rgba(208,232,216,0.03)', borderRadius: 8 }}>
            <span style={{ fontSize: 18, flexShrink: 0 }}>{h.icon}</span>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#d0e8d8', marginBottom: 2 }}>{h.title}</div>
              <div style={{ fontSize: 11, color: 'rgba(208,232,216,0.5)', lineHeight: 1.4 }}>{h.text}</div>
            </div>
          </div>
        ))}
      </div>
    </Modal>
  )
}
