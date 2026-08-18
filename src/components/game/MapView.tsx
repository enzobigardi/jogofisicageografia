import { COUNTRIES, REGIONS } from '../../game/GameContext'
import { useGame } from '../../game/GameContext'

interface Props {
  onRegionClick: (regionId: string) => void
  onCountryClick?: (countryId: string) => void
  exploredRegions: string[]
}

export default function MapView({ onRegionClick, exploredRegions }: Props) {
  const { state } = useGame()

  const getPlayerColor = (countryId: string): string => {
    const player = state.players.find(p => p.countryId === countryId)
    const country = COUNTRIES.find(c => c.id === countryId)
    return player ? (country?.color ?? '#888') : '#2a3a4a'
  }

  const getPlayerName = (countryId: string): string => {
    const player = state.players.find(p => p.countryId === countryId)
    return player?.name ?? ''
  }

  const currentPlayer = state.players[state.turnOrder[state.currentTurnIndex]]

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <svg
        viewBox="0 0 900 480"
        style={{ width: '100%', height: '100%' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Ocean */}
        <rect width={900} height={480} fill="#030d18" rx={4} />

        {/* Grid lines */}
        {[100, 200, 300, 400, 500, 600, 700, 800].map(x => (
          <line key={x} x1={x} y1={0} x2={x} y2={480} stroke="rgba(0,200,130,0.04)" strokeWidth={1} />
        ))}
        {[100, 200, 300, 400].map(y => (
          <line key={y} x1={0} y1={y} x2={900} y2={y} stroke="rgba(0,200,130,0.04)" strokeWidth={1} />
        ))}

        {/* Equator line */}
        <line x1={0} y1={240} x2={900} y2={240} stroke="rgba(0,200,130,0.08)" strokeWidth={1} strokeDasharray="8 6" />

        {/* ── Background continents (non-interactive, dark) ── */}

        {/* North America outline */}
        <path d="M55,68 L220,60 L235,100 L225,185 L180,215 L130,220 L80,195 L55,145 Z"
          fill="#0b1e2c" stroke="rgba(0,200,130,0.08)" strokeWidth={1} />

        {/* Greenland */}
        <path d="M230,35 L295,28 L310,58 L285,70 L240,65 Z"
          fill="#0b1e2c" stroke="rgba(0,200,130,0.06)" strokeWidth={1} />

        {/* South America outline */}
        <path d="M120,240 L215,232 L240,265 L248,355 L215,415 L165,420 L130,395 L108,320 Z"
          fill="#0b1e2c" stroke="rgba(0,200,130,0.08)" strokeWidth={1} />

        {/* Europe outline */}
        <path d="M385,55 L490,50 L505,78 L495,162 L445,170 L405,148 L388,108 Z"
          fill="#0b1e2c" stroke="rgba(0,200,130,0.08)" strokeWidth={1} />

        {/* Africa */}
        <path d="M385,182 L505,172 L518,228 L505,370 L455,408 L390,376 L368,285 L375,205 Z"
          fill="#0b1e2c" stroke="rgba(0,200,130,0.08)" strokeWidth={1} />

        {/* Middle East + Central Asia */}
        <path d="M490,182 L598,178 L612,255 L555,272 L490,255 Z"
          fill="#0b1e2c" stroke="rgba(0,200,130,0.08)" strokeWidth={1} />

        {/* Main Asia */}
        <path d="M498,52 L808,48 L828,98 L822,202 L768,258 L718,278 L635,262 L575,220 L545,185 L505,178 L495,108 Z"
          fill="#0b1e2c" stroke="rgba(0,200,130,0.08)" strokeWidth={1} />

        {/* India peninsula */}
        <path d="M570,220 L618,215 L625,285 L595,300 L562,268 Z"
          fill="#0b1e2c" stroke="rgba(0,200,130,0.06)" strokeWidth={1} />

        {/* Southeast Asia */}
        <path d="M680,255 L760,248 L775,298 L728,315 L688,285 Z"
          fill="#0b1e2c" stroke="rgba(0,200,130,0.06)" strokeWidth={1} />

        {/* Australia */}
        <path d="M692,335 L802,320 L825,375 L798,430 L705,432 L672,390 Z"
          fill="#0b1e2c" stroke="rgba(0,200,130,0.08)" strokeWidth={1} />

        {/* ── Explorable regions ── */}
        {REGIONS.map(region => {
          const explored = exploredRegions.includes(region.id)
          const cx = region.svgX
          const cy = region.svgY
          return (
            <g key={region.id} className="map-region" onClick={() => onRegionClick(region.id)}
              style={{ cursor: 'pointer' }}>
              <circle cx={cx} cy={cy} r={16}
                fill={explored ? 'rgba(79,209,197,0.2)' : 'rgba(0,200,130,0.08)'}
                stroke={explored ? '#4fd1c5' : 'rgba(0,200,130,0.3)'}
                strokeWidth={1} strokeDasharray={explored ? '0' : '3 2'}
              />
              <text x={cx} y={cy + 1} textAnchor="middle" dominantBaseline="middle"
                fontSize={11} fill={explored ? '#4fd1c5' : 'rgba(208,232,216,0.4)'}>
                {region.icon}
              </text>
              <text x={cx} y={cy + 24} textAnchor="middle" fontSize={8}
                fill={explored ? '#4fd1c5' : 'rgba(208,232,216,0.3)'} fontFamily="IBM Plex Sans">
                {region.name}
              </text>
            </g>
          )
        })}

        {/* ── Player countries ── */}
        {COUNTRIES.map(country => {
          const color = getPlayerColor(country.id)
          const playerName = getPlayerName(country.id)
          const isCurrentPlayer = currentPlayer?.countryId === country.id
          const cx = country.svgX
          const cy = country.svgY

          return (
            <g key={country.id}>
              <path d={country.svgShape}
                fill={color + '30'}
                stroke={isCurrentPlayer ? color : color + '60'}
                strokeWidth={isCurrentPlayer ? 2 : 1}
                style={{ filter: isCurrentPlayer ? `drop-shadow(0 0 6px ${color}80)` : 'none', transition: 'all 0.3s' }}
              />
              {/* Country label */}
              <text x={cx} y={cy - 8} textAnchor="middle" fontSize={10}
                fill={color} fontFamily="Rajdhani" fontWeight="600"
                style={{ pointerEvents: 'none', textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>
                {country.flag} {country.name}
              </text>
              {playerName && (
                <text x={cx} y={cy + 6} textAnchor="middle" fontSize={8}
                  fill={color + 'cc'} fontFamily="IBM Plex Sans"
                  style={{ pointerEvents: 'none' }}>
                  {playerName}
                </text>
              )}
              {isCurrentPlayer && (
                <circle cx={cx} cy={cy - 20} r={3} fill={color} opacity={0.8}>
                  <animate attributeName="opacity" values="0.8;0.2;0.8" dur="1.5s" repeatCount="indefinite" />
                </circle>
              )}
            </g>
          )
        })}

        {/* Map title */}
        <text x={8} y={476} fontSize={8} fill="rgba(0,200,130,0.2)" fontFamily="JetBrains Mono">
          MAPA MUNDIAL ESTRATÉGICO — ENERGIA GLOBAL
        </text>
      </svg>
    </div>
  )
}
