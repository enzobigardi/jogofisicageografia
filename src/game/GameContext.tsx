import { createContext, useContext, useReducer, type ReactNode } from 'react'
import type {
  GameState, PlayerState, SetupData, NegotiationState, Resources,
  Indicators, ActiveContract, FeedbackItem,
} from './types'
import { COUNTRIES, MISSIONS, GLOBAL_EVENTS, POWER_PLANTS, TECHNOLOGIES, REGIONS, QUESTIONS } from './data'

// ── Initial state ──

const INITIAL_SETUP: SetupData = {
  playerCount: 2,
  playerNames: ['', '', '', '', ''],
  selectedCountries: [],
  currentCardIndex: 0,
  missionRevealFor: null,
  drawnFirstPlayer: null,
}

const INITIAL_STATE: GameState = {
  phase: 'MENU',
  subPhase: 'EVENT',
  round: 1,
  firstPlayerSeq: 0,
  turnOrder: [],
  currentTurnIndex: 0,
  actionPoints: 2,
  players: [],
  globalStability: 100,
  activeEventId: null,
  roundLog: [],
  setupStep: 'count',
  setupData: INITIAL_SETUP,
  activeModal: null,
  negotiation: null,
  resolutionEntries: [],
  showResolution: false,
  gameOverReason: '',
  feedbacks: [],
}

// ── Action types ──

type Action =
  | { type: 'GOTO_SETUP' }
  | { type: 'SET_PLAYER_COUNT'; count: number }
  | { type: 'SET_PLAYER_NAME'; index: number; name: string }
  | { type: 'CONFIRM_NAMES' }
  | { type: 'SELECT_COUNTRY'; countryId: string }
  | { type: 'CONFIRM_COUNTRIES' }
  | { type: 'NEXT_CARD' }
  | { type: 'REVEAL_MISSION'; playerId: number }
  | { type: 'CONFIRM_MISSIONS' }
  | { type: 'DRAW_FIRST_PLAYER' }
  | { type: 'START_GAME' }
  | { type: 'APPLY_EVENT' }
  | { type: 'OPEN_MODAL'; modal: GameState['activeModal'] }
  | { type: 'CLOSE_MODAL' }
  | { type: 'BUILD_PLANT'; plantId: string; questionCorrect: boolean }
  | { type: 'RESEARCH_TECH'; techId: string; questionCorrect: boolean }
  | { type: 'EXPLORE_REGION'; regionId: string; questionCorrect: boolean }
  | { type: 'START_NEGOTIATION'; neg: NegotiationState }
  | { type: 'RESPOND_NEGOTIATION'; accepted: boolean; counter?: NegotiationState }
  | { type: 'FINALIZE_NEGOTIATION' }
  | { type: 'PROPOSE_DIPLOMACY'; fromId: number; toId: number }
  | { type: 'RESPOND_DIPLOMACY'; accepted: boolean; fromId: number; toId: number }
  | { type: 'END_TURN' }
  | { type: 'CONFIRM_RESOLUTION' }
  | { type: 'ADD_FEEDBACK'; feedback: Omit<FeedbackItem, 'id'> }
  | { type: 'CLEAR_FEEDBACKS' }

// ── Helper functions ──

function clampIndicator(val: number): number {
  return Math.min(20, Math.max(0, val))
}

function applyDelta(ind: Indicators, delta: Partial<Indicators>): Indicators {
  return {
    energia: clampIndicator(ind.energia + (delta.energia ?? 0)),
    economia: clampIndicator(ind.economia + (delta.economia ?? 0)),
    sustentabilidade: clampIndicator(ind.sustentabilidade + (delta.sustentabilidade ?? 0)),
    tecnologia: clampIndicator(ind.tecnologia + (delta.tecnologia ?? 0)),
    diplomacia: clampIndicator(ind.diplomacia + (delta.diplomacia ?? 0)),
  }
}

function createPlayer(id: number, name: string, countryId: string, missionId: string): PlayerState {
  const country = COUNTRIES.find(c => c.id === countryId)!
  return {
    id,
    name,
    countryId,
    indicators: { ...country.startingIndicators },
    resources: { ...country.startingResources },
    builtPlants: [],
    researchedTechs: [],
    missionId,
    missionCompleted: false,
    diplomaticRelations: {},
    energyProduction: country.energyProduction,
    energyDemand: country.energyDemand,
    deficitStreak: 0,
    exploredRegions: [],
    blackouts: 0,
    contracts: [],
  }
}

function computeTurnOrder(playerCount: number, firstPlayerSeq: number): number[] {
  const arr = Array.from({ length: playerCount }, (_, i) => i)
  const start = firstPlayerSeq % playerCount
  return [...arr.slice(start), ...arr.slice(0, start)]
}

function runWorldResolution(state: GameState): { players: PlayerState[]; stability: number; entries: string[] } {
  const entries: string[] = []
  let stability = state.globalStability
  let players = state.players.map(p => ({ ...p }))

  // Apply active contracts
  players = players.map(p => {
    const contractsCopy = p.contracts.map(c => ({ ...c }))
    const active = contractsCopy.filter(c => c.roundsLeft > 0)
    active.forEach(contract => {
      if (contract.toPlayerId === p.id) {
        // receive offer, send request
        const from = players.find(pp => pp.id === contract.fromPlayerId)
        if (from) {
          (Object.keys(contract.offerPerRound) as (keyof Resources)[]).forEach(k => {
            const amt = contract.offerPerRound[k] ?? 0
            p.resources[k] = Math.max(0, (p.resources[k] || 0) + amt)
          });
          (Object.keys(contract.requestPerRound) as (keyof Resources)[]).forEach(k => {
            const amt = contract.requestPerRound[k] ?? 0
            from.resources[k] = Math.max(0, (from.resources[k] || 0) - amt)
            p.resources[k] = Math.max(0, (p.resources[k] || 0) - amt)
          })
          entries.push(`📋 Contrato: ${from.name} → ${p.name} executado`)
        }
      }
    })
    return { ...p, contracts: contractsCopy.map(c => ({ ...c, roundsLeft: Math.max(0, c.roundsLeft - 1) })).filter(c => c.roundsLeft > 0) }
  })

  // Check event effects on production
  const event = state.activeEventId ? GLOBAL_EVENTS.find(e => e.id === state.activeEventId) : null
  let hydroMod = 1
  let windBonus = 0
  let heatWaveActive = false
  if (event) {
    if (event.effectCode === 'HYDRO_MINUS') hydroMod = 0.7
    if (event.effectCode === 'WIND_BONUS') windBonus = 1
    if (event.effectCode === 'HEAT_WAVE') heatWaveActive = true
  }

  players = players.map(p => {
    let prod = p.energyProduction
    let demand = p.energyDemand

    // Event modifiers on production
    if (hydroMod < 1 && p.builtPlants.includes('hidreletrica')) {
      prod = Math.round(prod * hydroMod)
      entries.push(`🌵 Seca: ${p.name} perde produção hidrelétrica`)
    }
    if (windBonus > 0 && p.builtPlants.includes('eolica')) {
      prod += windBonus
      entries.push(`🌬 Ventos: ${p.name} +1 energia eólica`)
    }
    if (heatWaveActive) {
      demand += 2
    }

    // Smart grid bonus
    if (p.researchedTechs.includes('redes')) prod += 1

    // Battery bonus
    if (p.researchedTechs.includes('baterias')) prod += 2

    let newP = { ...p, energyProduction: prod, energyDemand: demand }
    const surplus = prod - demand

    if (surplus < 0) {
      // Deficit
      const newStreak = p.deficitStreak + 1
      const economyLoss = newStreak >= 2 ? -4 : -2
      const isBlackout = newStreak >= 2
      entries.push(`⚠️ ${p.name}: déficit energético! ${isBlackout ? '💥 BLACKOUT!' : ''}`)
      stability -= isBlackout ? 5 : 2
      newP = {
        ...newP,
        deficitStreak: newStreak,
        blackouts: isBlackout ? p.blackouts + 1 : p.blackouts,
        indicators: applyDelta(newP.indicators, { economia: economyLoss, energia: -2 }),
      }
    } else {
      newP = { ...newP, deficitStreak: 0 }
      if (surplus > 0) entries.push(`✅ ${p.name}: abastecido (excesso: +${surplus})`)
    }

    // Reset energy production for next round (will be recalculated from plants)
    return newP
  })

  // Check heat wave penalties
  if (heatWaveActive) {
    players = players.map(p => {
      if (p.energyProduction < p.energyDemand) {
        entries.push(`🌡 ${p.name} não supriu onda de calor: -2 Economia`)
        return { ...p, indicators: applyDelta(p.indicators, { economia: -2 }) }
      }
      return p
    })
  }

  // Check sanctions
  const sanctionEvent = state.activeEventId === 'sancoes'
  if (sanctionEvent) {
    players = players.map(p => {
      if (p.indicators.diplomacia <= 7) {
        entries.push(`🚫 Sanções: ${p.name} diplomacia baixa → -2 Economia, -1 Diplomacia`)
        return { ...p, indicators: applyDelta(p.indicators, { economia: -2, diplomacia: -1 }) }
      }
      return p
    })
  }

  // Check tech event
  if (state.activeEventId === 'baterias_new') {
    players = players.map(p => {
      if (p.indicators.tecnologia >= 12) {
        entries.push(`⚡ Nova tech de baterias: ${p.name} +2 Energia`)
        return { ...p, indicators: applyDelta(p.indicators, { energia: 2 }) }
      }
      return p
    })
  }

  // Check missions
  players = players.map(p => {
    if (!p.missionCompleted) {
      const completed = checkMission(p)
      if (completed) {
        entries.push(`🎯 ${p.name} completou sua Missão Nacional! +5 pontos bônus`)
        return { ...p, missionCompleted: true }
      }
    }
    return p
  })

  // Collective sustainability bonus
  const avgSust = players.reduce((a, p) => a + p.indicators.sustentabilidade, 0) / players.length
  if (avgSust >= 12) {
    stability = Math.min(100, stability + 2)
    entries.push('🌱 Cooperação sustentável global: +2 Estabilidade')
  }

  stability = Math.min(100, Math.max(0, stability))
  return { players, stability, entries }
}

function checkMission(p: PlayerState): boolean {
  const m = MISSIONS.find(m => m.id === p.missionId)
  if (!m) return false
  switch (m.condition) {
    case 'sust16_renov3': {
      const renewables = p.builtPlants.filter(id => POWER_PLANTS.find(pp => pp.id === id)?.isRenewable)
      return p.indicators.sustentabilidade >= 16 && renewables.length >= 3
    }
    case 'tech3_tec14':
      return p.researchedTechs.length >= 3 && p.indicators.tecnologia >= 14
    case 'diplo3': {
      const partners = Object.values(p.diplomaticRelations).filter(v => v !== 'none')
      return partners.length >= 3
    }
    case 'ener18':
      return p.indicators.energia >= 18
    case 'econ18':
      return p.indicators.economia >= 18
    default:
      return false
  }
}

function calcEnergyProduction(p: PlayerState): number {
  let prod = COUNTRIES.find(c => c.id === p.countryId)!.energyProduction
  for (const plantId of p.builtPlants) {
    const plant = POWER_PLANTS.find(pp => pp.id === plantId)
    if (!plant) continue
    let bonus = plant.energyOutput
    // Tech bonuses
    if (plantId === 'solar' && p.researchedTechs.includes('solar2')) bonus += 1
    if (plantId === 'eolica' && p.researchedTechs.includes('eolica2')) bonus += 1
    if (plantId === 'nuclear' && p.researchedTechs.includes('nuclear2')) bonus += 2
    prod += bonus
  }
  if (p.researchedTechs.includes('redes')) prod += 1
  if (p.researchedTechs.includes('baterias')) prod += 2
  return prod
}

// ── Reducer ──

function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'GOTO_SETUP':
      return { ...INITIAL_STATE, phase: 'SETUP', setupStep: 'count' }

    case 'SET_PLAYER_COUNT': {
      const names = [...state.setupData.playerNames]
      return { ...state, setupData: { ...state.setupData, playerCount: action.count, playerNames: names } }
    }

    case 'SET_PLAYER_NAME': {
      const names = [...state.setupData.playerNames]
      names[action.index] = action.name
      return { ...state, setupData: { ...state.setupData, playerNames: names } }
    }

    case 'CONFIRM_NAMES':
      return { ...state, setupStep: 'countries' }

    case 'SELECT_COUNTRY': {
      const sel = state.setupData.selectedCountries.includes(action.countryId)
        ? state.setupData.selectedCountries.filter(c => c !== action.countryId)
        : [...state.setupData.selectedCountries, action.countryId].slice(0, state.setupData.playerCount)
      return { ...state, setupData: { ...state.setupData, selectedCountries: sel } }
    }

    case 'CONFIRM_COUNTRIES':
      return { ...state, setupStep: 'cards', setupData: { ...state.setupData, currentCardIndex: 0 } }

    case 'NEXT_CARD': {
      const nextIdx = state.setupData.currentCardIndex + 1
      if (nextIdx >= state.setupData.playerCount) {
        return { ...state, setupStep: 'missions', setupData: { ...state.setupData, currentCardIndex: 0, missionRevealFor: 0 } }
      }
      return { ...state, setupData: { ...state.setupData, currentCardIndex: nextIdx } }
    }

    case 'REVEAL_MISSION': {
      return { ...state, setupData: { ...state.setupData, missionRevealFor: action.playerId } }
    }

    case 'CONFIRM_MISSIONS': {
      const nextMission = (state.setupData.missionRevealFor ?? 0) + 1
      if (nextMission >= state.setupData.playerCount) {
        return { ...state, setupStep: 'draw' }
      }
      return { ...state, setupData: { ...state.setupData, missionRevealFor: nextMission } }
    }

    case 'DRAW_FIRST_PLAYER': {
      const drawn = Math.floor(Math.random() * state.setupData.playerCount)
      return { ...state, setupData: { ...state.setupData, drawnFirstPlayer: drawn } }
    }

    case 'START_GAME': {
      const { playerNames, selectedCountries, playerCount } = state.setupData
      const missionIds = MISSIONS.map(m => m.id)
      // Shuffle missions
      const shuffled = [...missionIds].sort(() => Math.random() - 0.5)
      const players: PlayerState[] = Array.from({ length: playerCount }, (_, i) =>
        createPlayer(i, playerNames[i] || `Jogador ${i + 1}`, selectedCountries[i], shuffled[i % shuffled.length])
      )
      const firstSeq = state.setupData.drawnFirstPlayer ?? 0
      const turnOrder = computeTurnOrder(playerCount, firstSeq)
      const eventId = GLOBAL_EVENTS[Math.floor(Math.random() * GLOBAL_EVENTS.length)].id
      return {
        ...state, phase: 'PLAYING', subPhase: 'EVENT', round: 1,
        firstPlayerSeq: firstSeq, turnOrder, currentTurnIndex: 0, actionPoints: 2,
        players, globalStability: 100, activeEventId: eventId, roundLog: [],
        activeModal: null, negotiation: null, showResolution: false,
      }
    }

    case 'APPLY_EVENT': {
      // Apply event immediate effects
      let players = state.players.map(p => ({ ...p }))
      let stability = state.globalStability
      const eventCode = GLOBAL_EVENTS.find(e => e.id === state.activeEventId)?.effectCode ?? ''

      if (eventCode === 'LITIO_BONUS') {
        players = players.map(p => ({ ...p, resources: { ...p.resources, litio: p.resources.litio + 1 } }))
      }
      if (eventCode === 'OIL_CRISIS') {
        players = players.map(p => {
          if (p.builtPlants.includes('termeletrica_petroleo')) {
            return { ...p, indicators: applyDelta(p.indicators, { economia: -2 }) }
          }
          return p
        })
        stability -= 3
      }
      if (eventCode === 'SOLAR_ADVANCE') {
        // Small immediate prod bonus for those with solar
        players = players.map(p => {
          if (p.builtPlants.includes('solar')) {
            return { ...p, indicators: applyDelta(p.indicators, { energia: 1 }) }
          }
          return p
        })
      }

      return {
        ...state, players, globalStability: stability,
        subPhase: 'TURN', actionPoints: 2,
      }
    }

    case 'OPEN_MODAL':
      return { ...state, activeModal: action.modal }

    case 'CLOSE_MODAL':
      return { ...state, activeModal: null, negotiation: null }

    case 'BUILD_PLANT': {
      const pid = state.turnOrder[state.currentTurnIndex]
      const player = state.players[pid]
      const plant = POWER_PLANTS.find(p => p.id === action.plantId)!
      const pts = state.actionPoints - 1
      const end = pts <= 0

      if (!action.questionCorrect) {
        // Consume action, no build
        return { ...state, actionPoints: pts, activeModal: null, currentTurnIndex: end ? state.currentTurnIndex + 1 : state.currentTurnIndex }
      }

      // Build the plant
      const cost = plant.cost - (player.countryId === 'brasil' && plant.id === 'hidreletrica' ? 2 : 0)
        - (player.countryId === 'brasil' && plant.id === 'solar' ? 0 : 0)
        - (player.countryId === 'china' && plant.id === 'solar' ? 2 : 0)
      const newRes: Resources = {
        ...player.resources,
        dinheiro: player.resources.dinheiro - cost,
        ...(plant.resourceRequired ? { [plant.resourceRequired]: player.resources[plant.resourceRequired] - plant.resourceCost } : {}),
      }

      let sustImpact = plant.sustainabilityImpact
      if (player.researchedTechs.includes('eficiencia_termo') && !plant.isRenewable && plant.id !== 'nuclear') {
        sustImpact += 1
      }

      const newIndicators = applyDelta(player.indicators, {
        energia: 2,
        sustentabilidade: sustImpact,
      })

      const newProd = calcEnergyProduction({ ...player, builtPlants: [...player.builtPlants, action.plantId] })

      const updatedPlayer: PlayerState = {
        ...player,
        resources: newRes,
        indicators: newIndicators,
        builtPlants: [...player.builtPlants, action.plantId],
        energyProduction: newProd,
      }

      const players = state.players.map((p, i) => i === pid ? updatedPlayer : p)
      return { ...state, players, actionPoints: pts, activeModal: null }
    }

    case 'RESEARCH_TECH': {
      const pid = state.turnOrder[state.currentTurnIndex]
      const player = state.players[pid]
      const tech = TECHNOLOGIES.find(t => t.id === action.techId)!
      const pts = state.actionPoints - 1

      if (!action.questionCorrect) {
        return { ...state, actionPoints: pts, activeModal: null }
      }

      const techCost = tech.cost - (player.countryId === 'eua' ? 2 : 0) - (player.countryId === 'alemanha' ? 1 : 0)
      const newRes: Resources = { ...player.resources, dinheiro: player.resources.dinheiro - techCost }
      let techGain = tech.technologyGain + (player.countryId === 'alemanha' ? 1 : 0)

      const newIndicators = applyDelta(player.indicators, { tecnologia: techGain })
      const newProd = calcEnergyProduction({ ...player, researchedTechs: [...player.researchedTechs, action.techId] })

      const updatedPlayer: PlayerState = {
        ...player,
        resources: newRes,
        indicators: newIndicators,
        researchedTechs: [...player.researchedTechs, action.techId],
        energyProduction: newProd,
      }
      const players = state.players.map((p, i) => i === pid ? updatedPlayer : p)
      return { ...state, players, actionPoints: pts, activeModal: null }
    }

    case 'EXPLORE_REGION': {
      const pid = state.turnOrder[state.currentTurnIndex]
      const player = state.players[pid]
      const region = REGIONS.find(r => r.id === action.regionId)!
      const pts = state.actionPoints - 1

      if (!action.questionCorrect) {
        return { ...state, actionPoints: pts, activeModal: null }
      }

      const newRes: Resources = { ...player.resources }
      ;(Object.keys(region.resources) as (keyof Resources)[]).forEach(k => {
        newRes[k] = (newRes[k] || 0) + (region.resources[k] ?? 0)
      })

      const updatedPlayer: PlayerState = {
        ...player,
        resources: newRes,
        exploredRegions: [...player.exploredRegions, action.regionId],
        indicators: applyDelta(player.indicators, { diplomacia: 1 }),
      }
      const players = state.players.map((p, i) => i === pid ? updatedPlayer : p)
      return { ...state, players, actionPoints: pts, activeModal: null }
    }

    case 'START_NEGOTIATION':
      return { ...state, negotiation: action.neg, actionPoints: state.actionPoints - 1, activeModal: null }

    case 'RESPOND_NEGOTIATION': {
      if (!state.negotiation) return state
      const neg = state.negotiation
      if (!action.accepted) {
        return { ...state, negotiation: { ...neg, phase: 'result', accepted: false }, activeModal: 'negotiate' }
      }
      // Execute the trade
      const fromP = state.players[neg.fromPlayerId]
      const toP = state.players[neg.toPlayerId]
      const offerKeys = Object.keys(neg.offer) as (keyof Resources)[]
      const reqKeys = Object.keys(neg.request) as (keyof Resources)[]

      const newFromRes = { ...fromP.resources }
      const newToRes = { ...toP.resources }

      offerKeys.forEach(k => {
        newFromRes[k] = (newFromRes[k] || 0) - (neg.offer[k] ?? 0)
        newToRes[k] = (newToRes[k] || 0) + (neg.offer[k] ?? 0)
      })
      reqKeys.forEach(k => {
        newToRes[k] = (newToRes[k] || 0) - (neg.request[k] ?? 0)
        newFromRes[k] = (newFromRes[k] || 0) + (neg.request[k] ?? 0)
      })

      let newFromDiplo = applyDelta(fromP.indicators, { diplomacia: 1 })
      let newToDiplo = applyDelta(toP.indicators, { diplomacia: 1 })

      const players = state.players.map(p => {
        if (p.id === fromP.id) return { ...p, resources: newFromRes, indicators: newFromDiplo }
        if (p.id === toP.id) return { ...p, resources: newToRes, indicators: newToDiplo }
        return p
      })

      // If multi-round contract
      if (neg.contractRounds > 0) {
        const contract: ActiveContract = {
          id: `c${Date.now()}`,
          fromPlayerId: neg.fromPlayerId,
          toPlayerId: neg.toPlayerId,
          offerPerRound: neg.offer,
          requestPerRound: neg.request,
          roundsLeft: neg.contractRounds,
        }
        const pWithContract = players.map(p => {
          if (p.id === fromP.id || p.id === toP.id) {
            return { ...p, contracts: [...p.contracts, contract] }
          }
          return p
        })
        return { ...state, players: pWithContract, negotiation: { ...neg, phase: 'result', accepted: true }, activeModal: 'negotiate' }
      }

      return { ...state, players, negotiation: { ...neg, phase: 'result', accepted: true }, activeModal: 'negotiate' }
    }

    case 'FINALIZE_NEGOTIATION':
      return { ...state, activeModal: null, negotiation: null }

    case 'PROPOSE_DIPLOMACY': {
      const fromP = state.players[action.fromId]
      const toP = state.players[action.toId]
      const current = fromP.diplomaticRelations[action.toId] ?? 'none'
      const levels: string[] = ['none', 'trade', 'freeZone', 'customs', 'commonMarket']
      const currentIdx = levels.indexOf(current)
      if (currentIdx >= levels.length - 1) return { ...state, activeModal: null, actionPoints: state.actionPoints - 1 }
      const nextLevel = levels[currentIdx + 1] as any
      // Just upgrade (both players)
      const players = state.players.map(p => {
        if (p.id === action.fromId) {
          return { ...p, diplomaticRelations: { ...p.diplomaticRelations, [action.toId]: nextLevel }, indicators: applyDelta(p.indicators, { diplomacia: 1 }) }
        }
        if (p.id === action.toId) {
          return { ...p, diplomaticRelations: { ...p.diplomaticRelations, [action.fromId]: nextLevel }, indicators: applyDelta(p.indicators, { diplomacia: 1 }) }
        }
        return p
      })
      return { ...state, players, activeModal: null, actionPoints: state.actionPoints - 1 }
    }

    case 'RESPOND_DIPLOMACY':
      return state // handled inline in PROPOSE_DIPLOMACY for simplicity

    case 'END_TURN': {
      const nextTurnIdx = state.currentTurnIndex + 1
      // All players done → resolution
      if (nextTurnIdx >= state.turnOrder.length) {
        const { players, stability, entries } = runWorldResolution(state)
        const isGameOver = stability <= 0
        if (isGameOver) {
          return {
            ...state, players, globalStability: 0,
            resolutionEntries: [...entries, '💀 COLAPSO ENERGÉTICO GLOBAL — derrota de todos!'],
            showResolution: true, phase: 'GAME_OVER',
            gameOverReason: 'A Estabilidade Energética Global chegou a zero. Colapso total.',
          }
        }
        if (state.round >= 8) {
          return {
            ...state, players, globalStability: stability,
            resolutionEntries: entries, showResolution: true,
            phase: 'GAME_OVER', gameOverReason: '8 rodadas concluídas.',
          }
        }
        return {
          ...state, players, globalStability: stability,
          subPhase: 'RESOLUTION', resolutionEntries: entries, showResolution: true,
        }
      }

      // Next player's turn
      return { ...state, currentTurnIndex: nextTurnIdx, actionPoints: 2, activeModal: null }
    }

    case 'CONFIRM_RESOLUTION': {
      const nextRound = state.round + 1
      const nextFirstSeq = state.firstPlayerSeq + 1
      const turnOrder = computeTurnOrder(state.players.length, nextFirstSeq)
      const eventId = GLOBAL_EVENTS[Math.floor(Math.random() * GLOBAL_EVENTS.length)].id
      return {
        ...state, round: nextRound, firstPlayerSeq: nextFirstSeq,
        turnOrder, currentTurnIndex: 0, actionPoints: 2,
        subPhase: 'EVENT', activeEventId: eventId,
        showResolution: false, resolutionEntries: [],
        activeModal: null, negotiation: null,
      }
    }

    case 'ADD_FEEDBACK': {
      const fb: FeedbackItem = { ...action.feedback, id: Date.now() }
      return { ...state, feedbacks: [...state.feedbacks, fb] }
    }

    case 'CLEAR_FEEDBACKS':
      return { ...state, feedbacks: state.feedbacks.filter(f => Date.now() - f.id > 2000) }

    default:
      return state
  }
}

// ── Context ──

interface Ctx {
  state: GameState
  dispatch: React.Dispatch<Action>
  currentPlayer: PlayerState | null
  currentCountry: (typeof COUNTRIES)[0] | null
}

const GameCtx = createContext<Ctx | null>(null)

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE)
  const pid = state.phase === 'PLAYING' ? state.turnOrder[state.currentTurnIndex] : -1
  const currentPlayer = pid >= 0 ? state.players[pid] ?? null : null
  const currentCountry = currentPlayer ? COUNTRIES.find(c => c.id === currentPlayer.countryId) ?? null : null

  return <GameCtx.Provider value={{ state, dispatch, currentPlayer, currentCountry }}>{children}</GameCtx.Provider>
}

export function useGame() {
  const ctx = useContext(GameCtx)
  if (!ctx) throw new Error('useGame must be used inside GameProvider')
  return ctx
}

export { QUESTIONS, REGIONS, POWER_PLANTS, TECHNOLOGIES, GLOBAL_EVENTS, COUNTRIES, MISSIONS }
