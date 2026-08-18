export type GamePhase = 'MENU' | 'SETUP' | 'PLAYING' | 'GAME_OVER'
export type SubPhase = 'EVENT' | 'TURN' | 'RESOLUTION'
export type DiplomacyLevel = 'none' | 'trade' | 'freeZone' | 'customs' | 'commonMarket'
export type ModalType = 'explore' | 'build' | 'research' | 'negotiate' | 'diplomacy' | 'help' | 'mission'
export type SetupStep = 'count' | 'names' | 'countries' | 'cards' | 'missions' | 'draw'

export interface Resources {
  dinheiro: number
  petroleo: number
  gas: number
  carvao: number
  uranio: number
  biomassa: number
  litio: number
  cobalto: number
  niquel: number
  terrasRaras: number
}

export const RESOURCE_LABELS: Record<keyof Resources, string> = {
  dinheiro: 'Dinheiro', petroleo: 'Petróleo', gas: 'Gás Natural', carvao: 'Carvão',
  uranio: 'Urânio', biomassa: 'Biomassa', litio: 'Lítio', cobalto: 'Cobalto',
  niquel: 'Níquel', terrasRaras: 'Terras Raras',
}

export const RESOURCE_ICONS: Record<keyof Resources, string> = {
  dinheiro: '💰', petroleo: '🛢', gas: '💨', carvao: '⬛',
  uranio: '☢', biomassa: '🌿', litio: '🔋', cobalto: '💎',
  niquel: '⚙', terrasRaras: '✨',
}

export interface Indicators {
  energia: number
  economia: number
  sustentabilidade: number
  tecnologia: number
  diplomacia: number
}

export interface ActiveContract {
  id: string
  fromPlayerId: number
  toPlayerId: number
  offerPerRound: Partial<Resources>
  requestPerRound: Partial<Resources>
  roundsLeft: number
}

export interface PlayerState {
  id: number
  name: string
  countryId: string
  indicators: Indicators
  resources: Resources
  builtPlants: string[]
  researchedTechs: string[]
  missionId: string
  missionCompleted: boolean
  diplomaticRelations: Record<number, DiplomacyLevel>
  energyProduction: number
  energyDemand: number
  deficitStreak: number
  exploredRegions: string[]
  blackouts: number
  contracts: ActiveContract[]
}

export interface NegotiationState {
  fromPlayerId: number
  toPlayerId: number
  offer: Partial<Resources>
  request: Partial<Resources>
  contractRounds: number
  phase: 'composing' | 'responding' | 'result'
  accepted: boolean | null
  counterOffer?: Partial<Resources>
  counterRequest?: Partial<Resources>
}

export interface GameState {
  phase: GamePhase
  subPhase: SubPhase
  round: number
  firstPlayerSeq: number
  turnOrder: number[]
  currentTurnIndex: number
  actionPoints: number
  players: PlayerState[]
  globalStability: number
  activeEventId: string | null
  roundLog: string[]
  setupStep: SetupStep
  setupData: SetupData
  activeModal: ModalType | null
  negotiation: NegotiationState | null
  resolutionEntries: string[]
  showResolution: boolean
  gameOverReason: string
  feedbacks: FeedbackItem[]
}

export interface SetupData {
  playerCount: number
  playerNames: string[]
  selectedCountries: string[]
  currentCardIndex: number
  missionRevealFor: number | null
  drawnFirstPlayer: number | null
}

export interface FeedbackItem {
  id: number
  playerId: number
  text: string
  positive: boolean
}

// ── Static data types ──

export interface Country {
  id: string
  name: string
  flag: string
  description: string
  startingIndicators: Indicators
  startingResources: Resources
  energyDemand: number
  energyProduction: number
  specialAdvantage: string
  specialLimitation: string
  color: string
  svgX: number
  svgY: number
  svgShape: string
}

export interface PowerPlant {
  id: string
  name: string
  icon: string
  cost: number
  energyOutput: number
  sustainabilityImpact: number
  resourceRequired: keyof Resources | null
  resourceCost: number
  minTechnology: number
  description: string
  transformChain: string[]
  isRenewable: boolean
}

export interface Technology {
  id: string
  name: string
  icon: string
  cost: number
  requiredTechs: string[]
  minTechnology: number
  description: string
  benefit: string
  technologyGain: number
}

export interface Question {
  id: string
  subject: 'fisica' | 'geografia'
  difficulty: 'medio' | 'dificil' | 'vestibular'
  text: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface GlobalEvent {
  id: string
  name: string
  icon: string
  description: string
  effectText: string
  effectCode: string
}

export interface Region {
  id: string
  name: string
  icon: string
  description: string
  resources: Partial<Resources>
  questionId: string
  opportunity: string
  svgX: number
  svgY: number
}

export interface Mission {
  id: string
  title: string
  description: string
  condition: string
}
