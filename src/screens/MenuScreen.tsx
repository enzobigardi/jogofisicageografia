import { useState } from 'react'
import { useGame } from '../game/GameContext'

type Section = 'menu' | 'howtoplay' | 'contents' | 'credits'

export default function MenuScreen() {
  const { dispatch } = useGame()
  const [section, setSection] = useState<Section>('menu')

  if (section !== 'menu') {
    return (
      <div style={{ minHeight: '100vh', background: '#040e16', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', padding: '40px 24px' }}>
        <button onClick={() => setSection('menu')} style={{ alignSelf: 'flex-start', background: 'none', border: '1px solid rgba(0,200,130,0.3)', color: '#00c882', padding: '6px 16px', borderRadius: 8, cursor: 'pointer', fontFamily: 'IBM Plex Sans', marginBottom: 28, fontSize: 13 }}>
          ← Voltar
        </button>
        {section === 'howtoplay' && <HowToPlay />}
        {section === 'contents' && <Contents />}
        {section === 'credits' && <Credits />}
      </div>
    )
  }

  return (
    <div style={{
      minHeight: '100vh', background: '#040e16',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(0,200,130,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,200,130,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
      }} />
      {/* Background glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(0,200,130,0.06) 0%, transparent 70%)',
      }} />

      <div style={{ position: 'relative', textAlign: 'center', maxWidth: 600 }}>
        {/* Logo */}
        <div style={{ marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 4 }}>
            <div style={{ width: 3, height: 40, background: 'linear-gradient(180deg, transparent, #00c882, transparent)' }} />
            <span style={{ fontSize: 11, letterSpacing: '0.3em', color: '#00c882', fontFamily: 'JetBrains Mono' }}>JOGO ESTRATÉGICO EDUCACIONAL</span>
            <div style={{ width: 3, height: 40, background: 'linear-gradient(180deg, transparent, #00c882, transparent)' }} />
          </div>
        </div>

        <h1 style={{
          fontFamily: 'Rajdhani', fontSize: 'clamp(38px, 7vw, 72px)',
          fontWeight: 700, color: '#d0e8d8', letterSpacing: '-1px',
          margin: '0 0 6px', lineHeight: 1,
        }}>
          ENERGIA GLOBAL
        </h1>
        <p style={{
          fontFamily: 'Rajdhani', fontSize: 'clamp(16px, 3vw, 26px)',
          fontWeight: 500, color: '#00c882', letterSpacing: '0.1em',
          margin: '0 0 14px',
        }}>
          A CRISE DAS MATRIZES
        </p>
        <p style={{ fontSize: 13, color: 'rgba(208,232,216,0.5)', marginBottom: 48, lineHeight: 1.6 }}>
          Jogo educativo de estratégia e geopolítica energética<br />
          Física · Geografia · 2–5 Jogadores
        </p>

        {/* Menu buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <button
            onClick={() => dispatch({ type: 'GOTO_SETUP' })}
            className="action-btn glow-green"
            style={{
              width: 280, padding: '16px 32px',
              background: 'linear-gradient(135deg, rgba(0,200,130,0.2), rgba(0,150,100,0.15))',
              border: '1px solid rgba(0,200,130,0.5)',
              borderRadius: 10, color: '#00c882',
              fontFamily: 'Rajdhani', fontSize: 22, fontWeight: 700, letterSpacing: '0.1em',
              cursor: 'pointer',
            }}
          >
            ▶ JOGAR
          </button>

          {[
            { label: 'COMO JOGAR', id: 'howtoplay' },
            { label: 'CONTEÚDOS', id: 'contents' },
            { label: 'CRÉDITOS', id: 'credits' },
          ].map(b => (
            <button key={b.id}
              onClick={() => setSection(b.id as Section)}
              className="action-btn"
              style={{
                width: 280, padding: '11px 32px',
                background: 'rgba(0,200,130,0.05)',
                border: '1px solid rgba(0,200,130,0.2)',
                borderRadius: 10, color: 'rgba(208,232,216,0.7)',
                fontFamily: 'Rajdhani', fontSize: 16, fontWeight: 600, letterSpacing: '0.1em',
                cursor: 'pointer',
              }}
            >
              {b.label}
            </button>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ marginTop: 52, display: 'flex', gap: 20, justifyContent: 'center', fontSize: 11, color: 'rgba(208,232,216,0.3)' }}>
          <span>FÍSICA · VESTIBULAR</span>
          <span>·</span>
          <span>GEOGRAFIA · GEOPOLÍTICA</span>
          <span>·</span>
          <span>8 RODADAS</span>
        </div>
      </div>
    </div>
  )
}

function HowToPlay() {
  const sections = [
    {
      title: 'Objetivo', icon: '🎯',
      text: 'Cada jogador lidera um país em crise energética por 8 rodadas. O objetivo é equilibrar Energia, Economia, Sustentabilidade, Tecnologia e Diplomacia. Não basta produzir mais energia — você precisa de uma política energética eficiente.',
    },
    {
      title: 'Pontos de Ação', icon: '⚡',
      text: 'Cada turno você tem exatamente 2 Pontos de Ação. Cada ação consome 1 ponto. Mesmo que erre uma questão e falhe a ação, o ponto é consumido. Você pode repetir a mesma ação duas vezes se quiser.',
    },
    {
      title: '5 Ações Disponíveis', icon: '🗺',
      text: 'EXPLORAR: acesse uma região do mundo para obter recursos (requer questão de Geografia). CONSTRUIR: construa usinas de energia (requer questão de Física). PESQUISAR: desenvolva tecnologias. NEGOCIAR: troque recursos com outros jogadores. DIPLOMACIA: aprofunde relações econômicas.',
    },
    {
      title: 'Eventos Globais', icon: '🌐',
      text: 'Cada rodada começa com um Evento Global que afeta todos os jogadores. Pode ser positivo (ventos favoráveis, avanço solar) ou negativo (seca, crise do petróleo). Os eventos alteram produção, recursos e indicadores.',
    },
    {
      title: 'Energia e Déficit', icon: '⚠️',
      text: 'Sua produção de energia precisa suprir sua demanda. Se houver déficit, você perde Economia. Dois déficits seguidos causam Blackout — penalidade maior e redução da Estabilidade Global.',
    },
    {
      title: 'Estabilidade Global', icon: '🌍',
      text: 'É um indicador coletivo (começa em 100). Se chegar a 0, TODOS perdem, mesmo o líder. Crises, blackouts, emissões e quebra de contratos a reduzem. Cooperação e transição energética a recuperam.',
    },
    {
      title: 'Vitória', icon: '🏆',
      text: 'Ao final da 8ª rodada, cada indicador vale até 20 pontos (total 100). Missão Nacional cumprida = +5 bônus. Em caso de empate: maior Sustentabilidade → maior Energia → maior Diplomacia.',
    },
  ]

  return (
    <div style={{ maxWidth: 700, width: '100%' }}>
      <h2 style={{ fontFamily: 'Rajdhani', fontSize: 32, color: '#00c882', marginBottom: 28, letterSpacing: '0.05em' }}>COMO JOGAR</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {sections.map(s => (
          <div key={s.title} className="panel" style={{ borderRadius: 12, padding: '16px 20px' }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <span style={{ fontSize: 22, flexShrink: 0 }}>{s.icon}</span>
              <div>
                <div style={{ fontFamily: 'Rajdhani', fontSize: 16, fontWeight: 600, color: '#d0e8d8', marginBottom: 4 }}>{s.title}</div>
                <p style={{ margin: 0, fontSize: 13, color: 'rgba(208,232,216,0.7)', lineHeight: 1.6 }}>{s.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Contents() {
  return (
    <div style={{ maxWidth: 700, width: '100%' }}>
      <h2 style={{ fontFamily: 'Rajdhani', fontSize: 32, color: '#00c882', marginBottom: 28 }}>CONTEÚDOS TRABALHADOS</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {[
          {
            subj: '⚛️ FÍSICA', color: '#4f9cf6', items: [
              'Energia potencial e cinética', 'Princípio da Conservação da Energia',
              'Transformações de energia', 'Eficiência energética',
              'Energia mecânica, térmica, elétrica', 'Cálculos de potência e rendimento',
            ]
          },
          {
            subj: '🌍 GEOGRAFIA', color: '#00c882', items: [
              'Fontes renováveis e não renováveis', 'Matriz energética vs matriz elétrica',
              'Geopolítica do petróleo e gás', 'Recursos estratégicos globais',
              'Blocos econômicos e integração', 'Impactos ambientais das fontes',
            ]
          },
        ].map(col => (
          <div key={col.subj} className="panel" style={{ borderRadius: 12, padding: '20px' }}>
            <div style={{ fontFamily: 'Rajdhani', fontSize: 18, fontWeight: 700, color: col.color, marginBottom: 14 }}>{col.subj}</div>
            {col.items.map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 8, fontSize: 12, color: 'rgba(208,232,216,0.7)' }}>
                <span style={{ color: col.color, marginTop: 1 }}>▸</span> {item}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="panel" style={{ borderRadius: 12, padding: '16px 20px', marginTop: 16 }}>
        <div style={{ fontFamily: 'Rajdhani', fontSize: 16, fontWeight: 600, color: '#d0e8d8', marginBottom: 8 }}>Mecânicas de aprendizado</div>
        <p style={{ fontSize: 13, color: 'rgba(208,232,216,0.6)', margin: 0, lineHeight: 1.6 }}>
          Conteúdos de Física e Geografia são trabalhados diretamente na jogabilidade, não em páginas teóricas separadas.
          Cada ação de Construir (desafio de Física) e Explorar (questão de Geografia) conecta o conhecimento a decisões estratégicas reais.
          Blocos econômicos são ensinados através das mecânicas de diplomacia e integração econômica.
        </p>
      </div>
    </div>
  )
}

function Credits() {
  return (
    <div style={{ maxWidth: 500, width: '100%', textAlign: 'center' }}>
      <h2 style={{ fontFamily: 'Rajdhani', fontSize: 32, color: '#00c882', marginBottom: 28 }}>CRÉDITOS</h2>
      <div className="panel" style={{ borderRadius: 16, padding: '32px', textAlign: 'center' }}>
        <div style={{ fontSize: 40, marginBottom: 16 }}>⚡</div>
        <h3 style={{ fontFamily: 'Rajdhani', fontSize: 24, color: '#d0e8d8', margin: '0 0 8px' }}>Energia Global</h3>
        <p style={{ fontSize: 13, color: 'rgba(208,232,216,0.5)', lineHeight: 1.6 }}>
          Jogo educativo de estratégia e geopolítica energética<br />
          Desenvolvido para o ensino de Física e Geografia no Ensino Médio
        </p>
        <div style={{ marginTop: 20, padding: '12px', background: 'rgba(0,200,130,0.05)', borderRadius: 8, fontSize: 12, color: 'rgba(208,232,216,0.4)' }}>
          Versão 1.0 · Educacional
        </div>
      </div>
    </div>
  )
}
