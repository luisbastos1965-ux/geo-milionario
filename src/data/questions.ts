export type TopicTag = "Água & Relevo" | "Energia & Geologia" | "Litoral & ZEE";

export interface Question {
  id: number;
  level: number;
  prize: string;
  safe?: boolean;
  topic: TopicTag;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  glossaryHint: string;
  geographerTip: string;
  explanation: string;
}

export const QUESTIONS: Question[] = [
  // PATAMAR 1 — FÁCIL (1–5)
  {
    id: 1,
    level: 1,
    prize: "Estudante",
    topic: "Litoral & ZEE",
    prompt: "Qual é o sentido predominante da deriva litoral na costa ocidental portuguesa?",
    options: ["Sul → Norte", "Este → Oeste", "Norte → Sul", "Oeste → Este"],
    correctIndex: 2,
    glossaryHint: "Deriva litoral: corrente costeira paralela à praia que transporta sedimentos (areias) ao longo do litoral.",
    geographerTip: "Pensa no vento dominante de verão em Portugal (a Nortada) e na ondulação do Atlântico Norte.",
    explanation: "Na costa ocidental portuguesa, a ondulação predominante de noroeste e a Nortada empurram os sedimentos de norte para sul."
  },
  {
    id: 2,
    level: 2,
    prize: "Explorador",
    topic: "Energia & Geologia",
    prompt: "Qual destas fontes de energia depende diretamente do calor interno da Terra?",
    options: ["Energia Eólica", "Energia Geotérmica", "Energia Solar Fotovoltaica", "Energia das Marés"],
    correctIndex: 1,
    glossaryHint: "Geotermia: aproveitamento da energia térmica proveniente do interior da crusta terrestre, muito comum em áreas vulcânicas.",
    geographerTip: "Em Portugal, o arquipélago dos Açores é o grande exemplo deste recurso.",
    explanation: "A energia geotérmica aproveita o calor armazenado nas rochas e fluidos do subsolo, sendo especialmente forte nos Açores."
  },
  {
    id: 3,
    level: 3,
    prize: "Observador",
    topic: "Litoral & ZEE",
    prompt: "O que significa a sigla ZEE no contexto do mar português?",
    options: [
      "Zona de Erosão Especial",
      "Zona Económica Exclusiva",
      "Zona de Exploração Eólica",
      "Zona de Estuário Estreito"
    ],
    correctIndex: 1,
    glossaryHint: "Área marítima até 200 milhas náuticas onde o Estado tem direitos soberanos de exploração e gestão dos recursos.",
    geographerTip: "Graças aos Açores e à Madeira, Portugal tem uma das maiores áreas marítimas da Europa.",
    explanation: "A ZEE (Zona Económica Exclusiva) estende-se até às 200 milhas náuticas e confere a Portugal direitos de exploração piscícola, energética e mineral."
  },
  {
    id: 4,
    level: 4,
    prize: "Cartógrafo",
    topic: "Água & Relevo",
    prompt: "Qual é o nome do processo em que a água da chuva penetra no solo e abastece os aquíferos?",
    options: ["Escoamento superficial", "Evaporação", "Infiltração", "Sublimação"],
    correctIndex: 2,
    glossaryHint: "Infiltração: passagem da água da superfície para as camadas subterrâneas através dos poros e fraturas das rochas.",
    geographerTip: "Solos arenosos ou com vegetação favorecem muito mais este processo do que o alcatrão das cidades.",
    explanation: "A infiltração permite recarregar os aquíferos subterrâneos e reduzir o risco de cheias urbanas ao diminuir o escoamento superficial."
  },
  {
    id: 5,
    level: 5,
    prize: "Técnico de Campo",
    safe: true,
    topic: "Energia & Geologia",
    prompt: "Qual é o principal desafio técnico da energia solar e da energia eólica na rede elétrica?",
    options: [
      "Elevadas emissões de CO₂",
      "Intermitência da produção",
      "Esgotamento rápido do vento",
      "Contaminação das águas subterrâneas"
    ],
    correctIndex: 1,
    glossaryHint: "Intermitência: variação irregular da produção energética consoante as condições meteorológicas e a hora do dia.",
    geographerTip: "Pensa no que acontece aos painéis solares à noite ou às eólicas numa noite sem vento.",
    explanation: "A intermitência obriga a combinar renováveis com armazenamento (como barragens reversíveis) para evitar apagões."
  },

  // PATAMAR 2 — MÉDIO (6–10)
  {
    id: 6,
    level: 6,
    prize: "Analista SIG",
    topic: "Litoral & ZEE",
    prompt: "Num esporão construído na costa oeste portuguesa (como em Espinho), onde tende a agravar-se a erosão?",
    options: [
      "A norte (barlamar)",
      "A sul (sotamar)",
      "No topo do esporão",
      "Apenas no alto mar"
    ],
    correctIndex: 1,
    glossaryHint: "Sotamar: lado abrigado da deriva litoral (a sul, em Portugal ocidental), onde passa a faltar areia retida pela obra.",
    geographerTip: "Se a areia vem de norte para sul e o esporão a trava, quem fica 'sem areia'?",
    explanation: "O esporão retém a areia a norte (barlamar) e provoca défice sedimentar e forte erosão a sul (sotamar)."
  },
  {
    id: 7,
    level: 7,
    prize: "Hidrólogo",
    topic: "Litoral & ZEE",
    prompt: "Que fenómeno oceânico explica a elevada riqueza em sardinha e carapau ao largo da costa ocidental portuguesa no verão?",
    options: ["Galgamento oceânico", "Maré-viva", "Upwelling", "Eutrofização"],
    correctIndex: 2,
    glossaryHint: "Upwelling: afloramento de águas profundas, frias e ricas em nutrientes até à superfície, impulsionado pelo vento.",
    geographerTip: "A Nortada de verão empurra as águas quentes da superfície para o largo, fazendo subir água fria do fundo.",
    explanation: "O upwelling traz nutrientes do fundo oceânico para a superfície, estimulando o fitoplâncton e alimentando os cardumes."
  },
  {
    id: 8,
    level: 8,
    prize: "Geólogo",
    topic: "Água & Relevo",
    prompt: "Em bacias hidrográficas com declives acentuados e rochas impermeáveis (como o granito pouco fraturado), o que tende a aumentar?",
    options: [
      "A recarga imediata de aquíferos",
      "A velocidade do escoamento superficial",
      "A largura da praia",
      "A evaporação noturna"
    ],
    correctIndex: 1,
    glossaryHint: "Escoamento superficial: água que corre sobre a superfície do terreno quando o solo não a consegue absorver.",
    geographerTip: "Se a água não entra na rocha e o terreno é a descer, ela ganha força à superfície.",
    explanation: "A impermeabilidade do solo e o forte declive aceleram o escoamento superficial, aumentando o risco de cheias rápidas."
  },
  {
    id: 9,
    level: 9,
    prize: "Urbanista",
    topic: "Litoral & ZEE",
    prompt: "Qual destas medidas de defesa costeira é considerada uma 'solução baseada na natureza' e de baixo impacto a sul?",
    options: [
      "Construção de esporões em série",
      "Enrocamento frontal pesado",
      "Reabilitação dunar com vegetação e passadiços",
      "Aterro sobre a zona de rebentação"
    ],
    correctIndex: 2,
    glossaryHint: "Reabilitação dunar: proteção e fixação das dunas com plantas adaptadas, funcionando como barreira natural ao mar.",
    geographerTip: "É a única opção que não coloca pedra ou betão a bloquear a deriva litoral.",
    explanation: "As dunas vegetadas amortecem a energia das ondas, retêm areia naturalmente e não agravam a erosão a sotamar."
  },
  {
    id: 10,
    level: 10,
    prize: "Geógrafo Sénior",
    safe: true,
    topic: "Energia & Geologia",
    prompt: "Qual é a principal razão que levou Portugal a encerrar as centrais termoelétricas a carvão?",
    options: [
      "Falta total de água nos rios",
      "Elevadas emissões de gases com efeito de estufa (CO₂)",
      "Impossibilidade de ligar carvão à rede elétrica",
      "Substituição integral por energia nuclear"
    ],
    correctIndex: 1,
    glossaryHint: "Descarbonização: transição energética para reduzir drasticamente as emissões de dióxido de carbono na produção elétrica.",
    geographerTip: "Portugal não tem centrais nucleares; a aposta tem sido na transição energética.",
    explanation: "O carvão é o combustível fóssil mais poluente em emissões de CO₂ por kWh produzido, sendo incompatível com as metas climáticas."
  },

  // PATAMAR 3 — DIFÍCIL (11–15)
  {
    id: 11,
    level: 11,
    prize: "Investigador",
    topic: "Litoral & ZEE",
    prompt: "Em que condições sazonais a reabilitação dunar sozinha revela menor eficácia imediata?",
    options: [
      "Durante temporais de inverno com agitação marítima extrema",
      "Durante o verão com Nortada fraca",
      "Em praias já recuadas por POOC",
      "Em zonas com forte upwelling"
    ],
    correctIndex: 0,
    glossaryHint: "As dunas são um processo lento de acumulação e fixação; ondas de tempestade podem erodir rapidamente o cordão dunar.",
    geographerTip: "Pensa na estação do ano em que as ondas chegam mais altas e com mais força à costa portuguesa.",
    explanation: "Nos temporais de inverno, a energia das ondas pode galgar e destruir dunas recém-recuperadas se não houver gestão integrada."
  },
  {
    id: 12,
    level: 12,
    prize: "Especialista em Litoral",
    topic: "Litoral & ZEE",
    prompt: "Quando o upwelling enfraquece devido a anos de águas mais quentes e ausência de Nortada, que risco aumenta na ZEE?",
    options: [
      "Aumento súbito dos cardumes",
      "Sobrepesca por menor renovação natural dos stocks",
      "Recarga excessiva dos aquíferos costeiros",
      "Inversão permanente da deriva norte–sul"
    ],
    correctIndex: 1,
    glossaryHint: "Sobrepesca: captura de pescado a um ritmo superior à capacidade de regeneração natural das espécies marinhas.",
    geographerTip: "Menos nutrientes à superfície significa menos alimento na base da cadeia trófica marinha.",
    explanation: "Com menos upwelling, há menor produtividade piscícola; manter o mesmo esforço de pesca conduz rapidamente à sobrepesca."
  },
  {
    id: 13,
    level: 13,
    prize: "Consultor Ambiental",
    topic: "Água & Relevo",
    prompt: "O que é o 'recuo programado' previsto em alguns Programas da Orla Costeira?",
    options: [
      "Aumentar a altura das falésias com betão",
      "Retirar ou relocalizar infraestruturas de zonas de risco para o interior",
      "Desviar os rios para longe do oceano",
      "Fechar todas as praias ao turismo no verão"
    ],
    correctIndex: 1,
    glossaryHint: "Recuo programado: estratégia de ordenamento do território que devolve espaço ao mar, retirando bens e pessoas de áreas críticas.",
    geographerTip: "Em vez de lutar eternamente contra o mar com betão, muda-se a ocupação humana de sítio.",
    explanation: "O recuo programado reduz o risco futuro para populações e bens face à subida do nível médio do mar e à erosão costeira."
  },
  {
    id: 14,
    level: 14,
    prize: "Professor Catedrático",
    topic: "Energia & Geologia",
    prompt: "Numa noite de inverno fria, sem sol e sem vento (calmaria), que recurso renovável despachável pode evitar um apagão?",
    options: [
      "Energia Solar Fotovoltaica",
      "Energia Eólica Onshore",
      "Energia Hídrica com albufeira (ou bombagem)",
      "Energia das Ondas em calmaria"
    ],
    correctIndex: 2,
    glossaryHint: "Energia despachável: fonte energética cuja produção pode ser ligada ou ajustada rapidamente conforme a procura da rede.",
    geographerTip: "Funciona como uma 'bateria gigante' pronta a abrir as comportas em minutos.",
    explanation: "As barragens com reserva de água (e bombagem) conseguem responder rapidamente aos picos de consumo quando sol e vento falham."
  },
  {
    id: 15,
    level: 15,
    prize: "Mestre da Geografia",
    topic: "Litoral & ZEE",
    prompt: "Qual é o principal dilema na gestão sustentável do litoral português a longo prazo?",
    options: [
      "Escolher exclusivamente entre turismo ou pesca",
      "Equilibrar proteção de frentes urbanas, continuidade da deriva litoral, custos públicos e sustentabilidade dos stocks",
      "Substituir todas as praias por portos de abrigo",
      "Eliminar completamente a fiscalização na ZEE para baixar impostos"
    ],
    correctIndex: 1,
    glossaryHint: "Gestão integrada da zona costeira: abordagem que articula fatores naturais, económicos, sociais e ambientais no mesmo território.",
    geographerTip: "Na Geografia do 11.º ano, a resposta certa raramente é extrema ou unilateral.",
    explanation: "A gestão costeira exige conciliar risco para as populações, dinâmica sedimentar natural, orçamento público e preservação da ZEE."
  }
];
