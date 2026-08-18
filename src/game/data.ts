import type { Country, PowerPlant, Technology, Question, GlobalEvent, Region, Mission } from './types'

export const COUNTRIES: Country[] = [
  {
    id: 'brasil', name: 'Brasil', flag: '🇧🇷',
    description: 'Líder mundial em energia renovável, com enorme potencial hidrelétrico, solar e de biomassa. Possui abundância de recursos naturais, mas enfrenta desafios em tecnologia avançada.',
    startingIndicators: { energia: 12, economia: 11, sustentabilidade: 13, tecnologia: 9, diplomacia: 12 },
    startingResources: { dinheiro: 20, petroleo: 2, gas: 1, carvao: 1, uranio: 1, biomassa: 4, litio: 2, cobalto: 0, niquel: 2, terrasRaras: 0 },
    energyDemand: 10, energyProduction: 12,
    specialAdvantage: 'Hidrelétricas custam 2 a menos. Biomassa gera +1 energia.',
    specialLimitation: 'Tecnologias nucleares avançadas custam +3.',
    color: '#00a550', svgX: 210, svgY: 295,
    svgShape: 'M155,255 L220,245 L245,275 L248,350 L210,400 L165,385 L140,330 L145,265 Z',
  },
  {
    id: 'eua', name: 'EUA', flag: '🇺🇸',
    description: 'Maior economia do mundo, com matriz energética diversificada. Lidera em tecnologia e P&D, mas possui alta demanda energética e grandes emissões históricas.',
    startingIndicators: { energia: 13, economia: 16, sustentabilidade: 8, tecnologia: 15, diplomacia: 11 },
    startingResources: { dinheiro: 28, petroleo: 3, gas: 3, carvao: 3, uranio: 2, biomassa: 1, litio: 1, cobalto: 0, niquel: 1, terrasRaras: 0 },
    energyDemand: 13, energyProduction: 13,
    specialAdvantage: 'Pesquisas de tecnologia custam 2 a menos. Começa com Tecnologia 15.',
    specialLimitation: 'Alta demanda energética. Déficit penaliza +1 economia extra.',
    color: '#3b82f6', svgX: 120, svgY: 150,
    svgShape: 'M65,80 L205,72 L222,115 L215,190 L145,210 L85,195 L60,145 L62,95 Z',
  },
  {
    id: 'china', name: 'China', flag: '🇨🇳',
    description: 'Maior consumidor e produtor de energia do mundo. Lidera em manufatura solar, mas ainda depende fortemente de carvão. Possui grandes reservas de terras raras.',
    startingIndicators: { energia: 14, economia: 14, sustentabilidade: 6, tecnologia: 12, diplomacia: 10 },
    startingResources: { dinheiro: 24, petroleo: 1, gas: 1, carvao: 5, uranio: 1, biomassa: 1, litio: 1, cobalto: 0, niquel: 1, terrasRaras: 3 },
    energyDemand: 14, energyProduction: 14,
    specialAdvantage: 'Painéis solares custam 2 a menos. Terras Raras geram renda extra.',
    specialLimitation: 'Começa com Sustentabilidade 6. Carvão penaliza -1 extra.',
    color: '#ef4444', svgX: 680, svgY: 165,
    svgShape: 'M575,75 L745,68 L762,115 L758,220 L705,255 L630,248 L580,212 L565,155 L568,95 Z',
  },
  {
    id: 'alemanha', name: 'Alemanha', flag: '🇩🇪',
    description: 'Referência mundial na Energiewende (transição energética). Lidera em eficiência e tecnologias renováveis, mas depende de importações de recursos energéticos.',
    startingIndicators: { energia: 10, economia: 13, sustentabilidade: 14, tecnologia: 16, diplomacia: 14 },
    startingResources: { dinheiro: 26, petroleo: 0, gas: 1, carvao: 1, uranio: 0, biomassa: 1, litio: 0, cobalto: 0, niquel: 0, terrasRaras: 0 },
    energyDemand: 10, energyProduction: 10,
    specialAdvantage: 'Começa com Tecnologia 16. Todas as tecnologias dão +1 bônus.',
    specialLimitation: 'Sem petróleo ou urânio inicial. Dependente de negociação.',
    color: '#f59e0b', svgX: 435, svgY: 100,
    svgShape: 'M418,75 L468,73 L480,92 L476,132 L440,138 L420,118 L412,95 Z',
  },
  {
    id: 'arabia', name: 'Arábia Saudita', flag: '🇸🇦',
    description: 'Maior exportador de petróleo do mundo. Rica em recursos fósseis e com alto potencial solar. Busca diversificar sua matriz antes que o petróleo perca relevância.',
    startingIndicators: { energia: 11, economia: 15, sustentabilidade: 5, tecnologia: 8, diplomacia: 13 },
    startingResources: { dinheiro: 30, petroleo: 6, gas: 4, carvao: 0, uranio: 0, biomassa: 0, litio: 0, cobalto: 0, niquel: 0, terrasRaras: 0 },
    energyDemand: 9, energyProduction: 11,
    specialAdvantage: 'Petróleo e gás geram +50% dinheiro em negociações. Alta Diplomacia inicial.',
    specialLimitation: 'Sustentabilidade começa em 5. Fontes renováveis custam +1.',
    color: '#10b981', svgX: 530, svgY: 230,
    svgShape: 'M490,195 L570,188 L582,245 L545,268 L495,255 L485,225 Z',
  },
]

export const POWER_PLANTS: PowerPlant[] = [
  {
    id: 'hidreletrica', name: 'Usina Hidrelétrica', icon: '💧',
    cost: 8, energyOutput: 4, sustainabilityImpact: -1, resourceRequired: null, resourceCost: 0,
    minTechnology: 4, isRenewable: true,
    description: 'Converte energia potencial da água em eletricidade. Alta capacidade, mas impacto ambiental significativo.',
    transformChain: ['Energia Potencial Gravitacional', 'Energia Cinética', 'Energia Mecânica', 'Energia Elétrica'],
  },
  {
    id: 'solar', name: 'Usina Solar Fotovoltaica', icon: '☀️',
    cost: 6, energyOutput: 2, sustainabilityImpact: 2, resourceRequired: null, resourceCost: 0,
    minTechnology: 5, isRenewable: true,
    description: 'Converte luz solar diretamente em eletricidade. Sem emissões operacionais, dependente de irradiação.',
    transformChain: ['Energia Luminosa (Solar)', 'Energia Elétrica'],
  },
  {
    id: 'eolica', name: 'Parque Eólico', icon: '💨',
    cost: 5, energyOutput: 2, sustainabilityImpact: 2, resourceRequired: null, resourceCost: 0,
    minTechnology: 5, isRenewable: true,
    description: 'Turbinas convertem energia cinética do vento em eletricidade. Variável, depende do regime de ventos.',
    transformChain: ['Energia Cinética (Vento)', 'Energia Mecânica', 'Energia Elétrica'],
  },
  {
    id: 'nuclear', name: 'Usina Nuclear', icon: '⚛️',
    cost: 14, energyOutput: 7, sustainabilityImpact: 0, resourceRequired: 'uranio', resourceCost: 2,
    minTechnology: 10, isRenewable: false,
    description: 'Fissão nuclear gera calor para produzir vapor e eletricidade. Alta capacidade, baixas emissões de carbono, mas exige tecnologia e gestão de resíduos.',
    transformChain: ['Energia Nuclear', 'Energia Térmica', 'Energia Mecânica', 'Energia Elétrica'],
  },
  {
    id: 'biomassa', name: 'Usina de Biomassa', icon: '🌿',
    cost: 4, energyOutput: 2, sustainabilityImpact: 0, resourceRequired: 'biomassa', resourceCost: 1,
    minTechnology: 3, isRenewable: true,
    description: 'Queima matéria orgânica para gerar energia. Pode ser carbono neutro quando bem gerenciada.',
    transformChain: ['Energia Química (Biomassa)', 'Energia Térmica', 'Energia Mecânica', 'Energia Elétrica'],
  },
  {
    id: 'termeletrica_carvao', name: 'Termelétrica a Carvão', icon: '⬛',
    cost: 3, energyOutput: 3, sustainabilityImpact: -3, resourceRequired: 'carvao', resourceCost: 1,
    minTechnology: 2, isRenewable: false,
    description: 'Queima de carvão mineral gera vapor para turbinas. Barata, estável, mas com altas emissões de CO₂.',
    transformChain: ['Energia Química (Carvão)', 'Energia Térmica', 'Energia Mecânica', 'Energia Elétrica'],
  },
  {
    id: 'termeletrica_petroleo', name: 'Termelétrica a Petróleo', icon: '🛢',
    cost: 3, energyOutput: 3, sustainabilityImpact: -2, resourceRequired: 'petroleo', resourceCost: 1,
    minTechnology: 2, isRenewable: false,
    description: 'Derivados de petróleo geram vapor. Flexível, porém depende de importações e emite CO₂.',
    transformChain: ['Energia Química (Petróleo)', 'Energia Térmica', 'Energia Mecânica', 'Energia Elétrica'],
  },
  {
    id: 'termeletrica_gas', name: 'Termelétrica a Gás', icon: '🔥',
    cost: 4, energyOutput: 3, sustainabilityImpact: -1, resourceRequired: 'gas', resourceCost: 1,
    minTechnology: 3, isRenewable: false,
    description: 'Gás natural queimado em turbinas. Mais eficiente que carvão, mas ainda combustível fóssil.',
    transformChain: ['Energia Química (Gás)', 'Energia Térmica', 'Energia Mecânica', 'Energia Elétrica'],
  },
]

export const TECHNOLOGIES: Technology[] = [
  {
    id: 'solar2', name: 'Painéis Fotovoltaicos II', icon: '🌞',
    cost: 8, requiredTechs: [], minTechnology: 6, technologyGain: 2,
    description: 'Segunda geração de painéis solares com eficiência 25% maior.',
    benefit: 'Usinas solares produzem +1 de energia. Custo de solar reduzido em 1.',
  },
  {
    id: 'eolica2', name: 'Turbinas Eólicas II', icon: '🌀',
    cost: 7, requiredTechs: [], minTechnology: 6, technologyGain: 2,
    description: 'Turbinas de última geração para ventos de baixa velocidade.',
    benefit: 'Parques eólicos produzem +1 de energia.',
  },
  {
    id: 'baterias', name: 'Baterias de Alta Capacidade', icon: '🔋',
    cost: 10, requiredTechs: ['solar2'], minTechnology: 9, technologyGain: 3,
    description: 'Sistema de armazenamento energético de larga escala. Exige lítio e cobalto.',
    benefit: 'Excesso de energia renovável é armazenado. +2 energia de bônus por rodada.',
  },
  {
    id: 'redes', name: 'Redes Elétricas Inteligentes', icon: '🕸',
    cost: 9, requiredTechs: [], minTechnology: 10, technologyGain: 2,
    description: 'Smart Grids reduzem perdas na transmissão e permitem melhor distribuição.',
    benefit: 'Eficiência +10%: energia de produção conta como +1.',
  },
  {
    id: 'eficiencia_termo', name: 'Eficiência Termelétrica', icon: '♻',
    cost: 6, requiredTechs: [], minTechnology: 7, technologyGain: 2,
    description: 'Técnicas avançadas de combustão reduzem emissões e aumentam eficiência.',
    benefit: 'Termelétricas reduzem impacto negativo de sustentabilidade em 1.',
  },
  {
    id: 'nuclear2', name: 'Reatores Nucleares Avançados', icon: '⚡',
    cost: 14, requiredTechs: ['nuclear2'], minTechnology: 14, technologyGain: 4,
    description: 'Reatores de 4ª geração: mais seguros, mais eficientes, menos resíduos.',
    benefit: 'Usinas nucleares produzem +2 energia. Custo reduzido em 2.',
  },
]

export const QUESTIONS: Question[] = [
  // FÍSICA
  {
    id: 'f01', subject: 'fisica', difficulty: 'vestibular',
    text: 'Em uma usina hidrelétrica, a sequência correta das transformações de energia que ocorrem desde a queda d\'água até a chegada de eletricidade às residências é:',
    options: [
      'Elétrica → Mecânica → Cinética → Potencial',
      'Potencial Gravitacional → Cinética → Mecânica (turbina) → Elétrica',
      'Cinética → Potencial → Elétrica → Mecânica',
      'Química → Térmica → Cinética → Elétrica',
    ],
    correctIndex: 1,
    explanation: 'A água represada possui energia potencial gravitacional. Ao cair, converte-se em energia cinética. As pás da turbina transformam essa energia cinética em energia mecânica rotacional, que o gerador converte em energia elétrica. Esta é a sequência clássica da geração hidrelétrica.',
  },
  {
    id: 'f02', subject: 'fisica', difficulty: 'dificil',
    text: 'Uma turbina eólica possui eficiência de 45%. Se o vento incide sobre as pás com potência de 800 kW, qual é a potência elétrica gerada?',
    options: ['360 kW', '440 kW', '800 kW', '1777 kW'],
    correctIndex: 0,
    explanation: 'Eficiência = (energia útil / energia total) × 100. Então: P_elétrica = 0,45 × 800 kW = 360 kW. Os outros 440 kW se dissipam como calor e perdas mecânicas, ilustrando que nenhuma conversão é 100% eficiente.',
  },
  {
    id: 'f03', subject: 'fisica', difficulty: 'vestibular',
    text: 'Pelo Princípio da Conservação da Energia, quando se afirma que "a energia não se cria nem se destrói, apenas se transforma", isso implica que numa usina termelétrica:',
    options: [
      'Toda energia química do combustível vira eletricidade',
      'A energia elétrica gerada é maior que a química consumida',
      'Parte da energia química se perde como calor residual, e a energia total do sistema permanece constante',
      'A energia térmica desaparece ao virar mecânica',
    ],
    correctIndex: 2,
    explanation: 'O Princípio da Conservação da Energia afirma que a energia total de um sistema isolado é constante. Numa termelétrica, a energia química do combustível transforma-se em térmica, mecânica e elétrica, mas parte inevitavelmente se dissipa como calor residual. A soma de todas as formas de energia permanece constante.',
  },
  {
    id: 'f04', subject: 'fisica', difficulty: 'dificil',
    text: 'Um painel solar fotovoltaico de 2 m² recebe irradiância de 1000 W/m² e possui eficiência de 20%. Qual é a potência elétrica gerada?',
    options: ['200 W', '400 W', '2000 W', '100 W'],
    correctIndex: 1,
    explanation: 'Potência incidente = irradiância × área = 1000 W/m² × 2 m² = 2000 W. Com eficiência de 20%: P_elétrica = 0,20 × 2000 = 400 W. Isso evidencia que mesmo com boa irradiação, a eficiência dos painéis limita a conversão de energia luminosa em elétrica.',
  },
  {
    id: 'f05', subject: 'fisica', difficulty: 'vestibular',
    text: 'Na fissão nuclear utilizada em usinas nucleares, a energia liberada tem como origem a:',
    options: [
      'Energia cinética dos elétrons da camada externa dos átomos',
      'Conversão de massa em energia, conforme E=mc²',
      'Combustão do urânio com oxigênio atmosférico',
      'Energia potencial eletrostática liberada na ionização',
    ],
    correctIndex: 1,
    explanation: 'Na fissão nuclear, o núcleo de urânio-235 absorve um nêutron e se divide em núcleos menores. A massa dos produtos é levemente menor que a massa original — essa diferença de massa (Δm) é convertida em energia pela relação de Einstein: E = Δmc². É por isso que reações nucleares liberam muito mais energia que reações químicas.',
  },
  {
    id: 'f06', subject: 'fisica', difficulty: 'medio',
    text: 'Em uma usina termelétrica a gás natural, a sequência de transformações energéticas é:',
    options: [
      'Luminosa → Elétrica → Mecânica',
      'Nuclear → Térmica → Mecânica → Elétrica',
      'Química → Térmica → Mecânica (turbina) → Elétrica',
      'Potencial → Cinética → Elétrica',
    ],
    correctIndex: 2,
    explanation: 'O gás natural possui energia química em suas ligações moleculares. A combustão libera energia térmica (calor), que gera vapor d\'água ou movimenta diretamente turbinas a gás, convertendo a energia térmica em mecânica. O gerador transforma a energia mecânica rotacional em energia elétrica.',
  },
  // GEOGRAFIA
  {
    id: 'g01', subject: 'geografia', difficulty: 'dificil',
    text: 'Qual país possui as maiores reservas provadas de petróleo do mundo, segundo dados da OPEP?',
    options: ['Arábia Saudita', 'Rússia', 'Venezuela', 'Irã'],
    correctIndex: 2,
    explanation: 'A Venezuela possui as maiores reservas provadas de petróleo do mundo, superando a Arábia Saudita principalmente por conta das reservas de petróleo pesado da Faixa do Orinoco. No entanto, a Arábia Saudita ainda lidera em produção e exportação devido à facilidade de extração de seu petróleo convencional de menor viscosidade.',
  },
  {
    id: 'g02', subject: 'geografia', difficulty: 'medio',
    text: 'O Brasil é referência mundial em energia renovável, com destaque para qual fonte na composição da sua matriz elétrica?',
    options: ['Energia Nuclear', 'Energia Hidrelétrica', 'Energia Solar', 'Biomassa de Cana-de-Açúcar'],
    correctIndex: 1,
    explanation: 'O Brasil possui uma das matrizes elétricas mais renováveis do mundo, com cerca de 80% de origem renovável, sendo a energia hidrelétrica a principal fonte, responsável por mais de 60% da geração elétrica. Isso diferencia a matriz elétrica brasileira da matriz energética total, que ainda inclui petróleo e gás para transporte e indústria.',
  },
  {
    id: 'g03', subject: 'geografia', difficulty: 'dificil',
    text: 'Qual fonte energética emite a maior quantidade de CO₂ por kWh de eletricidade gerada, contribuindo mais para o aquecimento global?',
    options: ['Gás Natural', 'Petróleo', 'Carvão Mineral', 'Biomassa'],
    correctIndex: 2,
    explanation: 'O carvão mineral emite cerca de 820 g de CO₂ por kWh gerado, o maior índice entre as fontes fósseis. O petróleo emite ~650 g/kWh, o gás natural ~490 g/kWh. Por isso a substituição do carvão é prioritária nas metas climáticas internacionais. O carvão é mais poluente devido à sua maior proporção de carbono por unidade de energia.',
  },
  {
    id: 'g04', subject: 'geografia', difficulty: 'medio',
    text: 'A Alemanha é reconhecida mundialmente por sua política de Energiewende (transição energética). Qual afirmação melhor descreve esse processo?',
    options: [
      'Ampliação do programa nuclear para reduzir emissões',
      'Abandono de renováveis em favor do gás natural',
      'Transição para energia renovável, com fechamento progressivo de nucleares e redução do carvão',
      'Aumento da dependência de importações de gás russo',
    ],
    correctIndex: 2,
    explanation: 'A Energiewende é a política alemã de transição energética, que prevê aumento das fontes renováveis (especialmente eólica e solar), o fechamento definitivo das usinas nucleares (concluído em 2023) e a redução gradual do carvão. É considerada uma das políticas energéticas mais ambiciosas do mundo, embora desafiadora por aumentar temporariamente a dependência de gás importado.',
  },
  {
    id: 'g05', subject: 'geografia', difficulty: 'vestibular',
    text: 'O lítio é considerado mineral estratégico para a transição energética por ser fundamental para a fabricação de:',
    options: [
      'Células fotovoltaicas de silício',
      'Baterias de íons de lítio para veículos elétricos e armazenamento de energia',
      'Turbinas eólicas offshore',
      'Reatores nucleares de fusão',
    ],
    correctIndex: 1,
    explanation: 'O lítio é o metal mais leve e possui alta capacidade eletroquímica, sendo essencial nas baterias de íons de lítio usadas em veículos elétricos, smartphones e sistemas de armazenamento de energia renovável. O chamado "triângulo do lítio" (Argentina, Bolívia, Chile) concentra cerca de 60% das reservas mundiais, tornando essa região geopoliticamente estratégica.',
  },
  {
    id: 'g06', subject: 'geografia', difficulty: 'vestibular',
    text: 'Sobre a geopolítica energética, analise: países com grande dependência de importação de energia tendem a:',
    options: [
      'Ter maior soberania e autonomia nas decisões de política externa',
      'Ser menos vulneráveis a sanções internacionais',
      'Ter sua política externa condicionada pelas relações com países fornecedores',
      'Investir menos em tecnologias de fontes alternativas',
    ],
    correctIndex: 2,
    explanation: 'A dependência energética é um fator de vulnerabilidade geopolítica. Países que importam petróleo, gás ou urânio têm sua política externa influenciada pela necessidade de manter boas relações com os fornecedores. Isso explica alianças estratégicas, como as relações Europa-Rússia em relação ao gás natural, ou a dependência de países consumidores em relação à OPEP.',
  },
  {
    id: 'g07', subject: 'geografia', difficulty: 'medio',
    text: 'Qual a diferença entre "matriz energética" e "matriz elétrica"?',
    options: [
      'São sinônimos: referem-se à mesma coisa',
      'Matriz elétrica inclui todas as fontes; matriz energética só inclui as renováveis',
      'Matriz energética engloba todas as fontes de energia (transportes, indústria, etc.); matriz elétrica é o subconjunto da geração de eletricidade',
      'Matriz energética é usada no contexto global; matriz elétrica no contexto nacional',
    ],
    correctIndex: 2,
    explanation: 'A matriz energética representa o conjunto de todas as fontes de energia utilizadas em um país — incluindo petróleo para transporte, gás para indústria e doméstico, lenha, etc. A matriz elétrica é uma parte da matriz energética, referente apenas às fontes usadas para gerar eletricidade. O Brasil tem uma matriz elétrica muito mais renovável do que sua matriz energética total.',
  },
  {
    id: 'g08', subject: 'geografia', difficulty: 'dificil',
    text: 'A China tornou-se o maior fabricante mundial de painéis solares fotovoltaicos. Isso se deve principalmente a:',
    options: [
      'Maior irradiação solar do território chinês em relação a outros países',
      'Política industrial de subsídios, mão de obra intensiva e controle da cadeia de minerais estratégicos como silício e terras raras',
      'Acordos bilaterais exclusivos com países do Oriente Médio',
      'Ausência de matriz termelétrica no país, forçando investimento em renováveis',
    ],
    correctIndex: 1,
    explanation: 'A liderança chinesa na manufatura solar resulta de uma combinação de fatores: política industrial com subsídios estatais, mão de obra abundante, controle da cadeia produtiva de silício e metais estratégicos, além de escala de produção que reduziu custos globalmente. Isso tornou a China dominante em toda a cadeia de valor da energia solar, desde mineração até fabricação de painéis.',
  },
]

export const GLOBAL_EVENTS: GlobalEvent[] = [
  {
    id: 'seca', name: 'Seca Prolongada', icon: '🌵',
    description: 'Estiagem severa atinge importantes bacias hidrográficas do mundo.',
    effectText: 'Usinas hidrelétricas produzem 30% menos energia. Países afetados perdem 1 de Energia.',
    effectCode: 'HYDRO_MINUS',
  },
  {
    id: 'crise_petroleo', name: 'Crise do Petróleo', icon: '🛢',
    description: 'Tensões no Oriente Médio elevam o preço do barril a recordes históricos.',
    effectText: 'Todos os países com termelétricas a petróleo perdem 2 de Economia. Petróleo vale +50% em negociações.',
    effectCode: 'OIL_CRISIS',
  },
  {
    id: 'ventos', name: 'Ventos Favoráveis', icon: '🌬',
    description: 'Padrão climático excepcional gera ventos fortes nas principais regiões eólicas.',
    effectText: 'Parques eólicos produzem 20% mais energia esta rodada. +1 Energia para quem possui eólicas.',
    effectCode: 'WIND_BONUS',
  },
  {
    id: 'litio', name: 'Descoberta de Lítio', icon: '🔋',
    description: 'Extenso depósito de lítio é encontrado na América do Sul.',
    effectText: 'Todos os jogadores recebem 1 unidade de Lítio. Baterias de Alta Capacidade ficam disponíveis por -2 do custo.',
    effectCode: 'LITIO_BONUS',
  },
  {
    id: 'solar_av', name: 'Avanço Fotovoltaico', icon: '☀️',
    description: 'Novo recorde de eficiência em células solares é anunciado por consórcio internacional.',
    effectText: 'Usinas solares produzem +1 energia esta rodada. Custo de construção solar reduzido em 1 permanentemente.',
    effectCode: 'SOLAR_ADVANCE',
  },
  {
    id: 'sancoes', name: 'Sanções Econômicas', icon: '🚫',
    description: 'Organismos internacionais implementam sanções contra países com baixa diplomacia.',
    effectText: 'Jogadores com Diplomacia ≤ 7 perdem 2 de Economia e 1 de Diplomacia.',
    effectCode: 'SANCTIONS',
  },
  {
    id: 'calor', name: 'Onda de Calor Global', icon: '🌡',
    description: 'Temperaturas recordes aumentam a demanda por ar-condicionado em todo o mundo.',
    effectText: 'Todos os jogadores têm demanda energética +2 nesta rodada. Quem não suprir perde -2 Economia.',
    effectCode: 'HEAT_WAVE',
  },
  {
    id: 'baterias_new', name: 'Nova Tecnologia de Baterias', icon: '⚡',
    description: 'Consórcio global lança bateria de estado sólido com 3× mais capacidade de armazenamento.',
    effectText: 'Jogadores com Tecnologia ≥ 12 ganham +2 Energia. Tecnologia Baterias fica -3 custo.',
    effectCode: 'BATTERY_TECH',
  },
]

export const REGIONS: Region[] = [
  {
    id: 'artico', name: 'Ártico', icon: '🧊',
    description: 'Vastas reservas de petróleo e gás sob o gelo ártico. Acesso difícil, impacto ambiental enorme.',
    resources: { petroleo: 3, gas: 2 },
    questionId: 'g06',
    opportunity: 'Acesso a petróleo e gás ártico. +3 petróleo e +2 gás, mas -2 Sustentabilidade.',
    svgX: 430, svgY: 28,
  },
  {
    id: 'caspio', name: 'Mar Cáspio', icon: '🌊',
    description: 'Região rica em hidrocarbonetos, ponto de disputas entre Rússia, Irã e países da Ásia Central.',
    resources: { petroleo: 2, gas: 2 },
    questionId: 'g01',
    opportunity: 'Acordo de exploração: +2 petróleo, +2 gás.',
    svgX: 548, svgY: 148,
  },
  {
    id: 'congo', name: 'Bacia do Congo', icon: '🌳',
    description: 'Segunda maior floresta tropical do mundo. Reservas de cobalto e coltan essenciais para eletrônica.',
    resources: { cobalto: 3, terrasRaras: 1, biomassa: 2 },
    questionId: 'g05',
    opportunity: 'Parceria de extração: +3 cobalto, +1 terras raras, +2 biomassa.',
    svgX: 440, svgY: 310,
  },
  {
    id: 'australia', name: 'Austrália', icon: '🦘',
    description: 'Grande produtor de urânio, níquel e lítio. Potencial solar enorme no outback.',
    resources: { uranio: 2, niquel: 2, litio: 2 },
    questionId: 'g03',
    opportunity: 'Contrato de mineração: +2 urânio, +2 níquel, +2 lítio.',
    svgX: 730, svgY: 370,
  },
  {
    id: 'siberia', name: 'Sibéria', icon: '❄️',
    description: 'Maior reserva de gás natural do mundo. Pipeline Russia-Europa abastece grande parte do continente.',
    resources: { gas: 4, litio: 1 },
    questionId: 'g04',
    opportunity: 'Acordo de gás: +4 gás natural por rodada durante 2 rodadas.',
    svxX: 640, svgY: 75,
    svgX: 640,
  },
  {
    id: 'andes', name: 'Andes / Chile-Bolívia', icon: '⛰',
    description: 'Triângulo do lítio: maiores reservas mundiais. Fundamental para a transição energética.',
    resources: { litio: 4, niquel: 1 },
    questionId: 'g05',
    opportunity: 'Parceria estratégica: +4 lítio. Fator multiplicador em negociações de baterias.',
    svgX: 165, svgY: 340,
  },
  {
    id: 'japao', name: 'Japão / Coreia do Sul', icon: '🗾',
    description: 'Centros de inovação em energia. Lideram em eficiência energética e tecnologias de hidrogênio.',
    resources: { terrasRaras: 2 },
    questionId: 'g08',
    opportunity: 'Parceria tecnológica: +2 terras raras e -2 custo na próxima pesquisa.',
    svgX: 790, svgY: 155,
  },
  {
    id: 'africa_sul', name: 'África do Sul', icon: '💎',
    description: 'Grandes reservas de carvão e minerais estratégicos, incluindo platina e cobalto.',
    resources: { carvao: 2, cobalto: 1, niquel: 1 },
    questionId: 'g07',
    opportunity: 'Acordo mineral: +2 carvão, +1 cobalto, +1 níquel.',
    svgX: 450, svgY: 380,
  },
]

export const MISSIONS: Mission[] = [
  {
    id: 'm1', title: 'Transição Verde',
    description: 'Termine a partida com Sustentabilidade ≥ 16 e pelo menos 3 fontes renováveis construídas.',
    condition: 'sust16_renov3',
  },
  {
    id: 'm2', title: 'Potência Tecnológica',
    description: 'Desenvolva pelo menos 3 tecnologias e termine com Tecnologia ≥ 14.',
    condition: 'tech3_tec14',
  },
  {
    id: 'm3', title: 'Diplomata Global',
    description: 'Estabeleça acordos comerciais (nível ≥ trade) com pelo menos 3 outros países.',
    condition: 'diplo3',
  },
  {
    id: 'm4', title: 'Independência Energética',
    description: 'Termine a partida com Energia ≥ 18 e sem contratos de importação obrigatória.',
    condition: 'ener18',
  },
  {
    id: 'm5', title: 'Crescimento Econômico',
    description: 'Termine a partida com Economia ≥ 18 e ao menos um contrato comercial ativo.',
    condition: 'econ18',
  },
]

export const DIPLOMACY_LABELS: Record<string, string> = {
  none: 'Sem acordo',
  trade: 'Acordo Comercial',
  freeZone: 'Zona de Livre Comércio',
  customs: 'União Aduaneira',
  commonMarket: 'Mercado Comum',
}

export const DIPLOMACY_BENEFITS: Record<string, string> = {
  trade: '-1 custo em negociações. Diplomacia mútua +1.',
  freeZone: '-2 custo em negociações. Projetos conjuntos disponíveis.',
  customs: '-3 custo em negociações. Compartilhamento de tecnologia básica.',
  commonMarket: '-4 custo. Acesso a tecnologias do parceiro. Crises afetam parcialmente os dois.',
}

export const END_TITLES = [
  { id: 'transicao', title: 'Líder da Transição Energética', condition: (p: any) => p.indicators.sustentabilidade >= 16 && p.builtPlants.filter((id: string) => ['hidreletrica','solar','eolica','biomassa'].includes(id)).length >= 3 },
  { id: 'independencia', title: 'Independência Energética', condition: (p: any) => p.indicators.energia >= 18 },
  { id: 'potencia_tec', title: 'Potência Tecnológica', condition: (p: any) => p.indicators.tecnologia >= 16 },
  { id: 'diplomatico', title: 'Arquiteto da Cooperação Global', condition: (p: any) => p.indicators.diplomacia >= 16 },
  { id: 'fosseis', title: 'Superpotência dos Combustíveis Fósseis', condition: (p: any) => p.resources.petroleo + p.resources.gas + p.resources.carvao >= 8 },
  { id: 'crescimento', title: 'Crescimento Insustentável', condition: (p: any) => p.indicators.economia >= 16 && p.indicators.sustentabilidade <= 8 },
  { id: 'colapso', title: 'Colapso Energético', condition: (p: any) => p.blackouts >= 2 },
]
