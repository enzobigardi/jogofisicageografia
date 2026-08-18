import { GameProvider, useGame } from './game/GameContext'
import MenuScreen from './screens/MenuScreen'
import SetupScreen from './screens/SetupScreen'
import GameScreen from './screens/GameScreen'
import EndScreen from './screens/EndScreen'

function AppRouter() {
  const { state } = useGame()
  const { phase } = state
  if (phase === 'MENU') return <MenuScreen />
  if (phase === 'SETUP') return <SetupScreen />
  if (phase === 'PLAYING') return <GameScreen />
  if (phase === 'GAME_OVER') return <EndScreen />
  return <MenuScreen />
}

export default function App() {
  return (
    <GameProvider>
      <AppRouter />
    </GameProvider>
  )
}
