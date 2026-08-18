import { useState } from 'react'

const insights = [
  {
    id: 1,
    type: 'positive',
    icon: '◎',
    title: 'Consistência Horária Melhorou',
    body: 'Nas últimas 2 semanas você manteve o horário de dormir com variação de apenas ±18 minutos. Isso é excelente para o ritmo circadiano.',
    metric: '+12%',
    metricLabel: 'regularidade',
    color: '#4fd1c5',
    date: 'Hoje',
    tags: ['circadiano', 'regularidade'],
  },
  {
    id: 2,
    type: 'insight',
    icon: '◈',
    title: 'Sono Profundo Aumenta às Quintas',
    body: 'Detectamos que às quintas-feiras seu sono profundo é 22% maior que a média. Analisando sua rotina, isso coincide com dias de exercício físico às 18h.',
    metric: '+22%',
    metricLabel: 'sono profundo',
    color: '#7c6af5',
    date: 'Há 2 dias',
    tags: ['exercício', 'padrão'],
  },
  {
    id: 3,
    type: 'warning',
    icon: '△',
    title: 'Latência Alta às Sextas-Feiras',
    body: 'Você leva em média 38 minutos para adormecer às sextas, comparado a 12 minutos nos outros dias. Possível relação com consumo de cafeína à tarde.',
    metric: '38 min',
    metricLabel: 'para adormecer',
    color: '#f6a34f',
    date: 'Há 3 dias',
    tags: ['cafeína', 'latência'],
  },
  {
    id: 4,
    type: 'insight',
    icon: '◎',
    title: 'Temperatura Ótima Identificada',
    body: 'Nas noites com temperatura ambiente entre 19–21°C seu score médio é 87. Fora dessa faixa, cai para 71. Considere ajustar o ar-condicionado.',
    metric: '87 vs 71',
    metricLabel: 'score',
    color: '#4fd1c5',
    date: 'Há 5 dias',
    tags: ['temperatura', 'ambiente'],
  },
  {
    id: 5,
    type: 'goal',
    icon: '✦',
    title: 'Meta: 8 Semanas de Rotina',
    body: 'Você está na 4ª semana consecutiva seguindo a rotina noturna. Pesquisas mostram que 8 semanas são suficientes para consolidar novos hábitos de sono.',
    metric: '4/8',
    metricLabel: 'semanas',
    color: '#a78bfa',
    date: 'Há 1 semana',
    tags: ['hábitos', 'meta'],
  },
]

const sleepFactors = [
  { name: 'Exercício físico', impact: 'alto', direction: 'positivo', icon: '🏃' },
  { name: 'Telas antes de dormir', impact: 'alto', direction: 'negativo', icon: '📱' },
  { name: 'Cafeína após 14h', impact: 'médio', direction: 'negativo', icon: '☕' },
  { name: 'Meditação', impact: 'médio', direction: 'positivo', icon: '🧘' },
  { name: 'Álcool', impact: 'alto', direction: 'negativo', icon: '🍷' },
  { name: 'Rotina consistente', impact: 'alto', direction: 'positivo', icon: '🔄' },
]

const sleepTips = [
  {
    title: 'Janela de sono',
    content: 'O sono antes da meia-noite tem proporção maior de sono profundo. Adormecer entre 22h–23h otimiza a recuperação física.',
    icon: '🌙',
  },
  {
    title: 'Ciclos de 90 min',
    content: 'Um ciclo completo dura ~90 minutos. Planejar acordar após 4, 5 ou 6 ciclos (6h, 7h30 ou 9h) reduz a sensação de sonolência.',
    icon: '🔁',
  },
  {
    title: 'Luz e melatonina',
    content: 'Luz azul suprime melatonina por até 3 horas. Use óculos ou filtros âmbar após às 20h para facilitar a transição para o sono.',
    icon: '💡',
  },
]

export default function Insights() {
  const [activeFilter, setActiveFilter] = useState<string | null>(null)

  const filtered = activeFilter
    ? insights.filter(i => i.type === activeFilter)
    : insights

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
      {/* Main feed */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Filters */}
        <div style={{ display: 'flex', gap: 8 }}>
          {[
            { key: null, label: 'Todos' },
            { key: 'positive', label: '✓ Positivos' },
            { key: 'insight', label: '◎ Padrões' },
            { key: 'warning', label: '△ Atenção' },
            { key: 'goal', label: '✦ Metas' },
          ].map(f => (
            <button key={String(f.key)} onClick={() => setActiveFilter(f.key)} style={{
              background: activeFilter === f.key ? 'rgba(124,106,245,0.15)' : 'rgba(120,130,200,0.05)',
              border: `1px solid ${activeFilter === f.key ? 'rgba(124,106,245,0.3)' : 'rgba(120,130,200,0.1)'}`,
              borderRadius: 20, padding: '6px 14px', fontSize: 12,
              color: activeFilter === f.key ? '#a78bfa' : '#6870a0',
              cursor: 'pointer', fontFamily: 'Outfit, sans-serif',
              transition: 'all 0.15s',
            }}>
              {f.label}
            </button>
          ))}
        </div>

        {/* Insight cards */}
        {filtered.map(insight => (
          <div key={insight.id} style={{
            background: '#111627', border: '1px solid rgba(120,130,200,0.1)',
            borderRadius: 20, padding: '20px 22px',
            borderLeft: `3px solid ${insight.color}`,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ color: insight.color, fontSize: 16 }}>{insight.icon}</span>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 500, color: '#e8eaf6' }}>{insight.title}</h3>
              </div>
              <span style={{ fontSize: 11, color: '#6870a0', flexShrink: 0, marginLeft: 12 }}>{insight.date}</span>
            </div>
            <p style={{ margin: '0 0 14px', fontSize: 13, color: '#a8b0d8', lineHeight: 1.6 }}>{insight.body}</p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {insight.tags.map(tag => (
                  <span key={tag} style={{
                    background: 'rgba(120,130,200,0.08)',
                    border: '1px solid rgba(120,130,200,0.12)',
                    borderRadius: 6, padding: '2px 8px', fontSize: 10, color: '#6870a0',
                  }}>{tag}</span>
                ))}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span className="font-display" style={{ fontSize: 20, color: insight.color, fontWeight: 400 }}>
                  {insight.metric}
                </span>
                <span style={{ fontSize: 10, color: '#6870a0' }}>{insight.metricLabel}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Sidebar */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Fatores */}
        <div style={{
          background: '#111627', border: '1px solid rgba(120,130,200,0.1)',
          borderRadius: 20, padding: '20px',
        }}>
          <h3 style={{ margin: '0 0 14px', fontSize: 13, color: '#6870a0', fontWeight: 400, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Fatores que Afetam Seu Sono
          </h3>
          {sleepFactors.map(f => (
            <div key={f.name} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '8px 0', borderBottom: '1px solid rgba(120,130,200,0.06)',
              fontSize: 12,
            }}>
              <span style={{ fontSize: 16 }}>{f.icon}</span>
              <span style={{ flex: 1, color: '#a8b0d8' }}>{f.name}</span>
              <span style={{
                padding: '2px 8px', borderRadius: 6, fontSize: 10,
                background: f.direction === 'positivo' ? 'rgba(79,209,197,0.1)' : 'rgba(246,163,79,0.1)',
                color: f.direction === 'positivo' ? '#4fd1c5' : '#f6a34f',
              }}>
                {f.direction === 'positivo' ? '↑' : '↓'} {f.impact}
              </span>
            </div>
          ))}
        </div>

        {/* Tips */}
        <div style={{
          background: '#111627', border: '1px solid rgba(120,130,200,0.1)',
          borderRadius: 20, padding: '20px',
        }}>
          <h3 style={{ margin: '0 0 14px', fontSize: 13, color: '#6870a0', fontWeight: 400, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Ciência do Sono
          </h3>
          {sleepTips.map((tip, i) => (
            <div key={i} style={{
              marginBottom: 14, paddingBottom: 14,
              borderBottom: i < sleepTips.length - 1 ? '1px solid rgba(120,130,200,0.06)' : 'none',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
                <span>{tip.icon}</span>
                <span style={{ fontSize: 13, fontWeight: 500, color: '#e8eaf6' }}>{tip.title}</span>
              </div>
              <p style={{ margin: 0, fontSize: 11, color: '#6870a0', lineHeight: 1.6 }}>{tip.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
