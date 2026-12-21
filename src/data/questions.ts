export type Difficulty = "facil" | "medio" | "dificil";
export type TopicTag = "Relevo & Hidrografia" | "Energia & Geologia" | "Litoral & ZEE";

export interface Question {
  id: number;
  prize: string;
  safe?: boolean;
  difficulty: Difficulty;
  topic: TopicTag;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  glossaryHint: string;
  geographerTip: string;
  explanation: string;
}

export const QUESTIONS: Question[] = [
  // =========================================================
  // FÁCEIS — 1 a 20
  // =========================================================
  {
    id: 1,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Qual é o ponto mais alto de Portugal continental?",
    options: [
      "Serra do Gerês",
      "Serra da Estrela",
      "Serra do Larouco",
      "Serra de Montemuro",
    ],
    correctIndex: 1,
    glossaryHint:
      "Cordilheira Central: sistema montanhoso que atravessa a Península Ibérica ao longo de cerca de 700 km entre Portugal e Espanha.",
    geographerTip:
      "Pensa na serra que é o prolongamento ocidental da Cordilheira Central e que ultrapassa os 1900 metros.",
    explanation:
      "A serra da Estrela, com 1993 m, é o ponto mais alto de Portugal continental e prolonga para ocidente a Cordilheira Central.",
  },
  {
    id: 2,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Qual é o ponto mais alto de Portugal, considerando todo o território nacional?",
    options: [
      "Pico Ruivo, na ilha da Madeira",
      "Pico da Vara, na ilha de São Miguel",
      "Pico Alto, na ilha Terceira",
      "Vulcão do Pico, na ilha do Pico",
    ],
    correctIndex: 3,
    glossaryHint:
      "Arquipélagos dos Açores e da Madeira: territórios de origem vulcânica, com relevo muito acidentado.",
    geographerTip:
      "O ponto mais alto do país não está no continente, mas num arquipélago de origem vulcânica, numa ilha que partilha o nome com a montanha.",
    explanation:
      "O vulcão do Pico, na ilha do Pico (Açores), com 2351 metros, é o ponto mais alto de Portugal.",
  },
  {
    id: 3,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Como se designa o conjunto de irregularidades que dão origem às diferentes formas da superfície terrestre?",
    options: [
      "Litoral",
      "Bacia hidrográfica",
      "Interflúvio",
      "Relevo",
    ],
    correctIndex: 3,
    glossaryHint:
      "Montanhas, planícies, colinas, planaltos e vales são exemplos das formas que este conjunto de irregularidades pode assumir.",
    geographerTip:
      "Procura o termo que engloba todas as formas da superfície terrestre, das montanhas aos vales.",
    explanation:
      "O relevo é o conjunto de irregularidades que originam formas como montanhas, planícies, colinas, planaltos e vales.",
  },
  {
    id: 4,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Que tipo de mapa representa a variação de altitude do relevo através de cores?",
    options: [
      "Mapa hipsométrico",
      "Mapa de bacias hidrográficas",
      "Mapa litológico",
      "Mapa de rede viária",
    ],
    correctIndex: 0,
    glossaryHint:
      "Este mapa baseia-se no traçado das curvas de nível, isto é, linhas que unem pontos de igual altitude.",
    geographerTip:
      "Repara no que mostra a legenda dos mapas do manual com escalas de cores entre 0 e mais de 1600 metros.",
    explanation:
      "O mapa hipsométrico usa cores, com base nas curvas de nível, para representar a variação de altitude do relevo.",
  },
  {
    id: 5,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Em Portugal continental, que zona do país apresenta, em geral, o relevo mais montanhoso?",
    options: [
      "A sul do rio Tejo",
      "A zona do Algarve litoral",
      "A zona das planícies do Sado",
      "A norte do rio Tejo",
    ],
    correctIndex: 3,
    glossaryHint:
      "Perfil topográfico: representação gráfica de um setor da superfície terrestre que permite observar os seus desníveis altimétricos.",
    geographerTip:
      "Lembra-te de onde se localizam as serras da Estrela, do Gerês e de Montesinho em relação ao rio Tejo.",
    explanation:
      "A norte do Tejo o relevo é mais acidentado, com montanhas, planaltos e vales profundos, e as altitudes médias são mais elevadas.",
  },
  {
    id: 6,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Qual é a superfície ligeiramente ondulada, quase plana, que resulta da ação erosiva sobre o relevo preexistente e que se destaca no Alentejo?",
    options: [
      "Fajã",
      "Peneplanície",
      "Caldeira",
      "Plataforma de abrasão",
    ],
    correctIndex: 1,
    glossaryHint:
      "O prefixo deste termo indica «quase»: trata-se de uma superfície quase plana, aplanada pela erosão.",
    geographerTip:
      "Pensa no tipo de relevo suave que domina a sul do Tejo, resultante de muito tempo de desgaste.",
    explanation:
      "A peneplanície é uma superfície quase plana, aplanada pela erosão, e a peneplanície alentejana é um dos seus exemplos mais vastos.",
  },
  {
    id: 7,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Qual é o maior rio de Portugal, que nasce na serra da Estrela e desagua na Figueira da Foz?",
    options: [
      "Tejo",
      "Douro",
      "Mondego",
      "Vouga",
    ],
    correctIndex: 2,
    glossaryHint:
      "Rios luso-espanhóis: rios que nascem em Espanha e desaguam em Portugal no oceano Atlântico.",
    geographerTip:
      "Este rio é o único dos grandes rios referidos cuja nascente e foz ficam ambas em território português.",
    explanation:
      "O Mondego, com 258 km, nasce na serra da Estrela e desagua na Figueira da Foz, sendo o maior rio nacional.",
  },
  {
    id: 8,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Qual é o rio mais extenso da Península Ibérica, que desagua em Lisboa?",
    options: [
      "Tejo",
      "Douro",
      "Guadiana",
      "Ebro",
    ],
    correctIndex: 0,
    glossaryHint:
      "Rede hidrográfica: conjunto formado pelo rio principal, os seus afluentes e subafluentes.",
    geographerTip:
      "Compara as extensões em quilómetros dos rios ibéricos apresentados no manual: este ultrapassa os 1000 km.",
    explanation:
      "O Tejo, com 1007 km, nasce na serra de Albarracín e desagua no Atlântico, em Lisboa.",
  },
  {
    id: 9,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Em que mar desagua o rio Ebro, uma exceção entre os grandes rios ibéricos?",
    options: [
      "Oceano Atlântico",
      "Mar Cantábrico",
      "Mar Mediterrâneo",
      "Mar Negro",
    ],
    correctIndex: 2,
    glossaryHint:
      "Os principais rios ibéricos correm de este para oeste porque as cadeias montanhosas têm uma orientação este-oeste e nordeste-sudoeste.",
    geographerTip:
      "A maioria dos rios ibéricos desagua no Atlântico; procura o mar a este da península onde este rio faz exceção.",
    explanation:
      "O Ebro desagua no mar Mediterrâneo, perto de Tarragona, ao contrário da maioria dos principais rios ibéricos, que desaguam no Atlântico.",
  },
  {
    id: 10,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Como se chama o extenso planalto que constitui o elemento central do relevo da Península Ibérica?",
    options: [
      "Maciço Calcário Estremenho",
      "Meseta Ibérica",
      "Cordilheira Bética",
      "Planície do Ebro",
    ],
    correctIndex: 1,
    glossaryHint:
      "Extensa superfície de erosão, com altitude média de 650 metros, que ocupa o interior da península.",
    geographerTip:
      "Portugal continental representa o extremo ocidental deste planalto central.",
    explanation:
      "A Meseta Ibérica é a principal unidade geomorfológica da península e Portugal continental é o seu extremo ocidental.",
  },
  {
    id: 11,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Que cordilheira separa a meseta setentrional da meseta meridional?",
    options: [
      "Pirenéus",
      "Cordilheira Cantábrica",
      "Sistema Ibérico",
      "Cordilheira Central",
    ],
    correctIndex: 3,
    glossaryHint:
      "Sistema montanhoso do centro da península, com orientação geral nordeste-sudoeste e cerca de 700 km de extensão.",
    geographerTip:
      "Em Portugal, esta cordilheira inclui as serras da Estrela, Açor, Lousã e Gardunha.",
    explanation:
      "A Cordilheira Central é a linha divisória entre as mesetas setentrional e meridional.",
  },
  {
    id: 12,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "A que se deve o relevo muito acidentado dos arquipélagos dos Açores e da Madeira?",
    options: [
      "À sua origem vulcânica",
      "À sua origem sedimentar",
      "À ação das geleiras",
      "À presença de rochas calcárias",
    ],
    correctIndex: 0,
    glossaryHint:
      "Placas tectónicas: blocos da crosta terrestre cuja interação provoca atividade sísmica e vulcânica.",
    geographerTip:
      "Pensa no que acontece quando o magma ascende do interior da Terra e atinge a superfície.",
    explanation:
      "Os dois arquipélagos têm origem vulcânica, o que lhes confere um relevo muito acidentado, com caldeiras e cones vulcânicos nos Açores.",
  },
  {
    id: 13,
    prize: "",
    difficulty: "facil",
    topic: "Energia & Geologia",
    prompt: "Qual foi a última erupção vulcânica ocorrida nos Açores, referida no manual?",
    options: [
      "A das Sete Cidades, em São Miguel",
      "A do Pico, na ilha do Pico",
      "A do Fogo, em São Miguel",
      "A dos Capelinhos, no Faial, em 1957",
    ],
    correctIndex: 3,
    glossaryHint:
      "Esta erupção prolongou-se por sete meses e meio e fez crescer a ilha em 2,4 km².",
    geographerTip:
      "Procura a erupção que aconteceu em 1957 e fez aumentar a área da ilha onde ocorreu.",
    explanation:
      "A erupção dos Capelinhos, no Faial, ocorreu em 1957 e foi a última dos Açores indicada no manual.",
  },
  {
    id: 14,
    prize: "",
    difficulty: "facil",
    topic: "Energia & Geologia",
    prompt: "Como se chama a energia renovável que aproveita o calor do interior da Terra e é explorada nos Açores?",
    options: [
      "Energia eólica",
      "Energia solar",
      "Energia geotérmica",
      "Energia hídrica",
    ],
    correctIndex: 2,
    glossaryHint:
      "Energia renovável que resulta do aproveitamento do calor do interior da Terra.",
    geographerTip:
      "Relaciona a intensa atividade vulcânica dos Açores com o calor existente no subsolo.",
    explanation:
      "A energia geotérmica aproveita o calor do interior da Terra e é produzida em centrais como a da Ribeira Grande, em São Miguel.",
  },
  {
    id: 15,
    prize: "",
    difficulty: "facil",
    topic: "Energia & Geologia",
    prompt: "Qual é a unidade morfoestrutural mais antiga e extensa de Portugal continental?",
    options: [
      "Orla Ocidental",
      "Maciço Hespérico",
      "Orla Meridional",
      "Bacias do Tejo e do Sado",
    ],
    correctIndex: 1,
    glossaryHint:
      "Também chamado Maciço Antigo, é constituído por rochas muito antigas e duras, sobretudo xistos e granitos.",
    geographerTip:
      "Pensa na unidade que ocupa a maior parte do território e que contém a maioria das jazidas de minerais metálicos.",
    explanation:
      "O Maciço Hespérico é a unidade mais antiga, extensa e diversificada, formada por rochas de elevada dureza como o granito e o xisto.",
  },
  {
    id: 16,
    prize: "",
    difficulty: "facil",
    topic: "Energia & Geologia",
    prompt: "Que tipo de recurso do subsolo é o cobre?",
    options: [
      "Mineral energético",
      "Mineral não metálico",
      "Mineral metálico",
      "Recurso hidromineral",
    ],
    correctIndex: 2,
    glossaryHint:
      "Os minerais deste tipo são constituídos por substâncias metálicas, como o ferro, o estanho e o zinco.",
    geographerTip:
      "Repara no esquema dos recursos do subsolo: o cobre aparece na mesma lista que o ferro, o zinco e o ouro.",
    explanation:
      "O cobre é um mineral metálico e as minas de Neves-Corvo, no Alentejo, são a maior reserva de cobre da União Europeia.",
  },
  {
    id: 17,
    prize: "",
    difficulty: "facil",
    topic: "Litoral & ZEE",
    prompt: "Quantos quilómetros se estende a linha de costa de Portugal continental?",
    options: [
      "632 quilómetros",
      "732 quilómetros",
      "932 quilómetros",
      "832 quilómetros",
    ],
    correctIndex: 3,
    glossaryHint:
      "Linha de costa: linha de contacto entre a terra e o mar, ao nível atingido pela maré alta, em período de calmia.",
    geographerTip:
      "O manual refere ainda que esta linha é pouco recortada, com um traçado quase retilíneo.",
    explanation:
      "A linha de costa de Portugal continental tem 832 quilómetros e é pouco recortada.",
  },
  {
    id: 18,
    prize: "",
    difficulty: "facil",
    topic: "Litoral & ZEE",
    prompt: "Como se chama o vento de norte ou noroeste que sopra na costa ocidental portuguesa, sobretudo no verão?",
    options: [
      "Nortada",
      "Levante",
      "Monção",
      "Mistral",
    ],
    correctIndex: 0,
    glossaryHint:
      "Este vento ativa as correntes de upwelling, que fazem subir águas frias e ricas em nutrientes.",
    geographerTip:
      "O nome deste vento indica a direção de onde ele sopra.",
    explanation:
      "A nortada é um vento de norte ou noroeste que sopra no verão e aciona o upwelling, favorecendo a abundância de sardinha e carapau.",
  },
  {
    id: 19,
    prize: "",
    difficulty: "facil",
    topic: "Litoral & ZEE",
    prompt: "Até que distância da linha de costa se estende a Zona Económica Exclusiva (ZEE)?",
    options: [
      "Até às 50 milhas",
      "Até às 100 milhas",
      "Até às 200 milhas",
      "Até às 500 milhas",
    ],
    correctIndex: 2,
    glossaryHint:
      "Nesta área marítima, os estados costeiros têm direito de exploração, gestão e conservação dos recursos naturais.",
    geographerTip:
      "O mesmo número aparece na definição de plataforma continental, mas em metros de profundidade.",
    explanation:
      "A ZEE estende-se desde a linha de costa até às 200 milhas e a portuguesa é a 3.ª maior da União Europeia.",
  },
  {
    id: 20,
    prize: "",
    difficulty: "facil",
    topic: "Litoral & ZEE",
    prompt: "Qual é a principal modalidade turística de Portugal associada ao mar, segundo o manual?",
    options: [
      "Turismo náutico",
      "Turismo costeiro ou balnear",
      "Turismo científico",
      "Turismo de mergulho",
    ],
    correctIndex: 1,
    glossaryHint:
      "Este segmento envolve atividades de lazer associadas ao sol e à praia.",
    geographerTip:
      "Das duas modalidades referidas, uma é a principal e a outra está ainda em emergência no país.",
    explanation:
      "O turismo costeiro ou balnear é a principal modalidade turística de Portugal, enquanto o turismo náutico está em emergência.",
  },

  // =========================================================
  // MÉDIAS — 21 a 40
  // =========================================================
  {
    id: 21,
    prize: "",
    difficulty: "medio",
    topic: "Relevo & Hidrografia",
    prompt: "Em que cordilheira europeia se situa o Monte Elbrus, com 5642 metros de altitude?",
    options: [
      "Nos Alpes",
      "Nos Pirenéus",
      "No Cáucaso",
      "Nos Cárpatos",
    ],
    correctIndex: 2,
    glossaryHint:
      "Europa Meridional: região mais acidentada e montanhosa do continente, com sistemas de elevada altitude, cumes pontiagudos e fortes declives.",
    geographerTip:
      "Procura a cordilheira que atravessa seis países, entre a Europa e a Ásia, e que é a única a superar os 5000 metros.",
    explanation:
      "O Monte Elbrus, com 5642 m, é o ponto mais alto da cordilheira do Cáucaso, a mais elevada entre os sistemas montanhosos europeus do manual.",
  },
  {
    id: 22,
    prize: "",
    difficulty: "medio",
    topic: "Relevo & Hidrografia",
    prompt: "Quando o movimento tectónico é do tipo fraturante, que estruturas dão origem na crosta terrestre?",
    options: [
      "Falhas",
      "Enrugamentos",
      "Dolinas",
      "Fajãs",
    ],
    correctIndex: 0,
    glossaryHint:
      "Tectónica: movimento ao nível da crosta terrestre, que pode ser fraturante ou dúctil.",
    geographerTip:
      "Pensa na diferença entre uma rocha que se parte e uma rocha que se dobra: cada comportamento dá origem a uma estrutura distinta.",
    explanation:
      "A tectónica fraturante origina falhas, enquanto a tectónica dúctil origina enrugamentos.",
  },
  {
    id: 23,
    prize: "",
    difficulty: "medio",
    topic: "Relevo & Hidrografia",
    prompt: "Onde nasce o rio Douro?",
    options: [
      "Na serra de Albarracín",
      "Na serra da Estrela",
      "Na serra de Cazorla",
      "Na serra de Urbión",
    ],
    correctIndex: 3,
    glossaryHint:
      "Bacia hidrográfica: área drenada pelo rio principal e pelos seus afluentes, desde a linha de interflúvio até à margem dos rios.",
    geographerTip:
      "O Douro é um rio luso-espanhol, por isso a sua nascente fica do outro lado da fronteira, no Sistema Ibérico.",
    explanation:
      "O Douro nasce na serra de Urbión, no Sistema Ibérico, e desagua no Atlântico entre Vila Nova de Gaia e o Porto.",
  },
  {
    id: 24,
    prize: "",
    difficulty: "medio",
    topic: "Relevo & Hidrografia",
    prompt: "Que formas de relevo são características das regiões graníticas?",
    options: [
      "Dolinas, poljes e uvalas",
      "Bolas graníticas e inselbergs",
      "Campos de lapiás e algares",
      "Caldeiras e cones vulcânicos",
    ],
    correctIndex: 1,
    glossaryHint:
      "Litologia: ramo da Geologia que estuda os diferentes tipos de rocha e as suas características físicas e químicas.",
    geographerTip:
      "O granito é uma rocha muito dura e resistente à erosão; pensa nas formas que sobram quando o resto é desgastado.",
    explanation:
      "Nas regiões graníticas surgem bolas graníticas, inselbergs (montes-ilha), pias, blocos pedunculados e marmitas de gigante, além de vales profundos e encaixados.",
  },
  {
    id: 25,
    prize: "",
    difficulty: "medio",
    topic: "Relevo & Hidrografia",
    prompt: "Quais são as principais serras calcárias de Portugal, integradas no Maciço Calcário Estremenho?",
    options: [
      "Aire e Candeeiros",
      "Gerês e Montemuro",
      "Caramulo e Estrela",
      "São Mamede e Ossa",
    ],
    correctIndex: 0,
    glossaryHint:
      "Erosão cársica: processo típico de rochas calcárias, muito permeáveis, que origina galerias, cursos de água subterrâneos e dolinas.",
    geographerTip:
      "As serras graníticas do norte e centro ficam de fora; procura as que pertencem ao Maciço Calcário Estremenho.",
    explanation:
      "As serras de Aire e Candeeiros são as principais serras calcárias do país e fazem parte do Maciço Calcário Estremenho.",
  },
  {
    id: 26,
    prize: "",
    difficulty: "medio",
    topic: "Relevo & Hidrografia",
    prompt: "Na ilha da Madeira, como se designam as vertentes da costa norte, menos expostas aos raios solares?",
    options: [
      "Vertentes soalheiras",
      "Vertentes torrenciais",
      "Vertentes umbrias",
      "Vertentes aplanadas",
    ],
    correctIndex: 2,
    glossaryHint:
      "Encosta: lado ou vertente de uma elevação, que pode estar mais ou menos exposta ao sol.",
    geographerTip:
      "A Cordilheira Central da Madeira tem orientação este-oeste e divide a ilha em duas vertentes com exposição solar oposta.",
    explanation:
      "A Cordilheira Central opõe as vertentes umbrias da costa norte, menos expostas ao sol, às vertentes soalheiras da costa sul.",
  },
  {
    id: 27,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Que placas litosféricas se encontram na junção tripla onde se localiza o arquipélago dos Açores?",
    options: [
      "Africana, antártica e pacífica",
      "Americana, indo-australiana e africana",
      "Euroasiática, pacífica e africana",
      "Americana, euroasiática e africana",
    ],
    correctIndex: 3,
    glossaryHint:
      "Rifte da Terceira, Crista Médio-Atlântica e falha Açores-Gibraltar: acidentes tectónicos associados a esta zona de contacto.",
    geographerTip:
      "Pensa nas placas que ladeiam o oceano Atlântico a norte e a sul dos Açores.",
    explanation:
      "Os Açores situam-se na zona de contacto das placas americana, euroasiática e africana, o que explica a intensa atividade sísmica e vulcânica.",
  },
  {
    id: 28,
    prize: "",
    difficulty: "medio",
    topic: "Litoral & ZEE",
    prompt: "O que são fajãs, forma de relevo presente em quase todas as ilhas açorianas?",
    options: [
      "Lagoas formadas no interior de caldeiras vulcânicas",
      "Superfícies planas no sopé de arribas altas e declivosas",
      "Zonas de libertação de vapor e gases a alta temperatura",
      "Vales submarinos que ligam a plataforma continental ao fundo",
    ],
    correctIndex: 1,
    glossaryHint:
      "Arriba: costa com forte declive, de altitude variável, exposta à ação erosiva do mar.",
    geographerTip:
      "Os materiais que se desprendem de uma arriba acumulam-se numa zona baixa e plana, muitas vezes aproveitada para agricultura.",
    explanation:
      "As fajãs são superfícies planas no sopé das arribas, formadas por materiais desprendidos destas e geralmente férteis para a agricultura.",
  },
  {
    id: 29,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Qual é a unidade morfoestrutural mais recente de Portugal continental?",
    options: [
      "Bacias Sedimentares do Tejo e do Sado",
      "Maciço Hespérico",
      "Orla Meridional",
      "Orla Ocidental",
    ],
    correctIndex: 0,
    glossaryHint:
      "Unidade morfoestrutural: área com características geológicas e de relevo idênticas, a que correspondem rochas e formas de relevo distintas.",
    geographerTip:
      "Procura a unidade onde predominam rochas sedimentares de origem fluvial e marinha, como areias, argilas e calcários, e o relevo é de planície.",
    explanation:
      "As Bacias Sedimentares do Tejo e do Sado formam a unidade mais recente, com rochas sedimentares e uma extensa planície.",
  },
  {
    id: 30,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Que mina, localizada na região Centro, abriga o maior depósito de volfrâmio da União Europeia?",
    options: [
      "Neves-Corvo",
      "Aljustrel",
      "Panasqueira",
      "Urgeiriça",
    ],
    correctIndex: 2,
    glossaryHint:
      "Volfrâmio: minério também designado por tungsténio, utilizado na produção de aços duros.",
    geographerTip:
      "Das duas grandes minas do Maciço Antigo, uma fica no Alentejo e é a maior reserva de cobre da UE; a outra, mais antiga, fica no Centro.",
    explanation:
      "A mina da Panasqueira é a mais antiga do país e tem o maior depósito de volfrâmio da UE, o segundo maior do mundo.",
  },
  {
    id: 31,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Que região é o maior centro produtor de rochas ornamentais, graças à faixa de mármores Estremoz-Borba-Vila Viçosa?",
    options: [
      "A Região Norte",
      "A Região Centro",
      "O Algarve",
      "O Alentejo",
    ],
    correctIndex: 3,
    glossaryHint:
      "Rochas ornamentais: rochas utilizadas como materiais nobres de construção e decoração, por exemplo em pavimentos e revestimentos.",
    geographerTip:
      "Os mármores são calcários cristalinos; procura a região onde se situa a maior reserva destes calcários.",
    explanation:
      "O Alentejo é o maior centro produtor de rochas ornamentais, pois aí está a maior reserva de calcários cristalinos (mármores).",
  },
  {
    id: 32,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Em que ano cessou a produção de urânio nas minas da Urgeiriça?",
    options: [
      "1970",
      "2001",
      "1994",
      "1940",
    ],
    correctIndex: 1,
    glossaryHint:
      "Urânio: recurso energético não renovável que constitui a base do combustível nuclear.",
    geographerTip:
      "O manual refere que a produção era exclusivamente para exportação e que cessou já no início do século XXI.",
    explanation:
      "A produção de urânio cessou em 2001; em Portugal não existem centrais nucleares, pelo que a produção se destinava à exportação.",
  },
  {
    id: 33,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Que porto nacional, de águas profundas, é a principal porta de entrada do abastecimento energético de Portugal?",
    options: [
      "O porto de Sines",
      "O porto de Leixões",
      "O porto de Lisboa",
      "O porto de Aveiro",
    ],
    correctIndex: 0,
    glossaryHint:
      "Gás natural: recurso energético que Portugal importa, quer por gasodutos quer por barco, através de um terminal marítimo.",
    geographerTip:
      "Pensa no terminal marítimo que permite a Portugal importar gás natural de outros países e que lidera na quantidade de mercadorias movimentadas.",
    explanation:
      "O porto de Sines é um porto de águas profundas e a principal entrada de gás natural, carvão, petróleo e derivados.",
  },
  {
    id: 34,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Entre que valores se situou a dependência energética de Portugal nos últimos vinte anos referidos no manual?",
    options: [
      "Entre 30% e 50%",
      "Entre 50% e 70%",
      "Entre 70% e 90%",
      "Entre 90% e 100%",
    ],
    correctIndex: 2,
    glossaryHint:
      "Dependência energética: situação em que um país precisa de importar recursos energéticos por falta de produção nacional.",
    geographerTip:
      "Relaciona o encerramento das minas de carvão e a ausência de petróleo e gás natural com a necessidade de importar.",
    explanation:
      "Devido à falta de produção nacional a partir de combustíveis fósseis, Portugal registou uma dependência energética entre 70% e 90%.",
  },
  {
    id: 35,
    prize: "",
    difficulty: "medio",
    topic: "Litoral & ZEE",
    prompt: "No processo de recuo de uma arriba, o que é a plataforma de abrasão?",
    options: [
      "Uma cavidade escavada na base da arriba pelas ondas",
      "Uma praia de areia formada pelas correntes litorais",
      "Uma arriba que o mar já não consegue atingir",
      "Uma superfície pedregosa formada pelos fragmentos desmoronados",
    ],
    correctIndex: 3,
    glossaryHint:
      "Abrasão marinha: processo de desgaste da costa pela ação mecânica e química das águas do mar e dos materiais que as ondas, correntes e marés transportam.",
    geographerTip:
      "Segue a sequência: o mar desgasta a base, o topo desmorona e os fragmentos acumulam-se aos pés da arriba.",
    explanation:
      "Os fragmentos resultantes dos desmoronamentos acumulam-se na base da arriba e formam uma superfície pedregosa, a plataforma de abrasão.",
  },
  {
    id: 36,
    prize: "",
    difficulty: "medio",
    topic: "Litoral & ZEE",
    prompt: "Qual destas atividades humanas contribui para a diminuição do volume de sedimentos na deriva norte-sul?",
    options: [
      "O aumento da precipitação no litoral",
      "A construção de barragens",
      "O reforço da nortada no verão",
      "A erupção de vulcões submarinos",
    ],
    correctIndex: 1,
    glossaryHint:
      "Deriva norte-sul: corrente paralela à linha de praia, induzida pela aproximação oblíqua das ondas, com papel central no transporte de sedimentos.",
    geographerTip:
      "Os rios levam sedimentos até ao mar; pensa no que impede esses materiais de chegar à costa.",
    explanation:
      "A construção de barragens, a extração de inertes, a ocupação de dunas e as defesas costeiras reduzem os sedimentos e provocam o recuo da linha de costa.",
  },
  {
    id: 37,
    prize: "",
    difficulty: "medio",
    topic: "Litoral & ZEE",
    prompt: "Ao largo de que cabo a plataforma continental portuguesa atinge a sua largura máxima, de 70 km?",
    options: [
      "Cabo da Roca",
      "Cabo Mondego",
      "Cabo Espichel",
      "Cabo de São Vicente",
    ],
    correctIndex: 0,
    glossaryHint:
      "Plataforma continental: relevo submarino de fraco declive, extensão submersa da crosta continental até cerca dos 200 m de profundidade.",
    geographerTip:
      "A plataforma portuguesa é estreita, com 20 a 60 km em média; procura o cabo ao largo do qual ela mais se alarga, junto à região de Lisboa.",
    explanation:
      "A plataforma continental atinge os 70 km de largura ao largo do cabo da Roca, embora seja relativamente estreita no conjunto do país.",
  },
  {
    id: 38,
    prize: "",
    difficulty: "medio",
    topic: "Litoral & ZEE",
    prompt: "Qual é o comprimento do canhão da Nazaré, o maior vale submarino da Europa?",
    options: [
      "Mais de 70 km",
      "Mais de 120 km",
      "Mais de 170 km",
      "Mais de 270 km",
    ],
    correctIndex: 2,
    glossaryHint:
      "Planície abissal: setor do fundo oceânico que se estende para além do talude continental, em grandes profundidades.",
    geographerTip:
      "Este vale prolonga-se desde a plataforma continental até à planície abissal e é responsável pelas «ondas gigantes» da Nazaré.",
    explanation:
      "O canhão da Nazaré prolonga-se por mais de 170 km e atinge profundidades superiores a 5000 metros na planície abissal.",
  },
  {
    id: 39,
    prize: "",
    difficulty: "medio",
    topic: "Litoral & ZEE",
    prompt: "Qual dos seguintes acidentes litorais se localiza na região de Aveiro?",
    options: [
      "O tômbolo",
      "O lido",
      "O estuário do Sado",
      "O Haff-delta",
    ],
    correctIndex: 3,
    glossaryHint:
      "Acidentes litorais: reentrâncias e saliências ao longo da faixa costeira, resultantes da ação erosiva do mar, que originam diferentes formas de relevo litoral.",
    geographerTip:
      "Repara nos nomes ligados a localidades da costa: Peniche tem o tômbolo e Faro tem o lido.",
    explanation:
      "O Haff-delta de Aveiro é um dos acidentes litorais que interrompem a regularidade da linha de costa de Portugal continental.",
  },
  {
    id: 40,
    prize: "",
    difficulty: "medio",
    topic: "Litoral & ZEE",
    prompt: "Em que tipo de locais se situa a maior parte dos principais portos marítimos nacionais?",
    options: [
      "No topo de arribas altas e escarpadas",
      "Em estuários ou enseadas a sul dos cabos",
      "Em costas de praia abertas e expostas",
      "Em zonas de plataforma continental larga",
    ],
    correctIndex: 1,
    glossaryHint:
      "Abrigos naturais: zonas protegidas da ação dos ventos, das correntes e da ondulação, resultantes de reentrâncias e saliências da costa.",
    geographerTip:
      "Um porto precisa de águas calmas para facilitar a navegação e proteger as infraestruturas; pensa onde a costa oferece esse abrigo.",
    explanation:
      "Os portos localizam-se sobretudo em estuários ou enseadas a sul dos cabos, áreas abrigadas que facilitam a navegação, a defesa das infraestruturas e a pesca.",
  },

  // =========================================================
  // DIFÍCEIS — 41 a 60
  // =========================================================
  {
    id: 41,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "Que percentagem do território de Portugal continental se situa abaixo dos 400 metros de altitude?",
    options: [
      "50%",
      "60%",
      "70%",
      "80%",
    ],
    correctIndex: 2,
    glossaryHint:
      "Altitude: distância vertical de um ponto da superfície terrestre em relação ao nível médio do mar, representada nos mapas hipsométricos por cores.",
    geographerTip:
      "Lembra-te de que o país tem muitas planícies e planaltos de baixa altitude, e que as áreas mais altas se concentram no norte.",
    explanation:
      "Cerca de 70% do território de Portugal continental situa-se abaixo dos 400 metros, o que mostra o predomínio de altitudes baixas.",
  },
  {
    id: 42,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "Que percentagem das altitudes inferiores a 200 metros se localiza a sul do rio Tejo?",
    options: [
      "61,5%",
      "41,5%",
      "71,5%",
      "51,5%",
    ],
    correctIndex: 0,
    glossaryHint:
      "Contrastes altimétricos: diferenças de altitude entre regiões, que em Portugal opõem o norte ao sul e o litoral ao interior.",
    geographerTip:
      "O manual dá um valor complementar para o norte: mais de 95% das terras acima dos 400 metros ficam a norte do Tejo.",
    explanation:
      "61,5% das altitudes inferiores a 200 metros situam-se a sul do Tejo, reflexo do relevo mais baixo e aplanado desta região.",
  },
  {
    id: 43,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "A sul do Tejo, as serras raramente ultrapassam os 600 metros. Quais são as duas exceções?",
    options: [
      "Caldeirão e Arrábida",
      "Sicó e Montejunto",
      "Candeeiros e Aire",
      "São Mamede e Monchique",
    ],
    correctIndex: 3,
    glossaryHint:
      "Relevo residual: forma de relevo que subsiste acima de uma superfície aplanada pela erosão.",
    geographerTip:
      "Procura as duas serras que se destacam da peneplanície alentejana e das serras algarvias, em vez de serem apenas colinas baixas.",
    explanation:
      "As serras de São Mamede e de Monchique são as exceções a sul do Tejo, pois as restantes serras raramente ultrapassam os 600 metros.",
  },
  {
    id: 44,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "Entre que altitudes se desenvolvem as superfícies aplanadas da meseta setentrional?",
    options: [
      "Entre os 200 e os 500 metros",
      "Entre os 500 e os 800 metros",
      "Entre os 800 e os 1200 metros",
      "Entre os 300 e os 400 metros",
    ],
    correctIndex: 1,
    glossaryHint:
      "Meseta setentrional: secção da Meseta Ibérica a norte da Cordilheira Central, que inclui parte do relevo de Portugal continental a norte do Tejo.",
    geographerTip:
      "Não confundas a superfície da meseta com as serras que se erguem acima dela, que atingem altitudes superiores.",
    explanation:
      "As superfícies aplanadas da meseta setentrional situam-se entre os 500 e os 800 metros, e as serras que as intercalam atingem os 800 a 1200 metros.",
  },
  {
    id: 45,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "Qual é a altitude da meseta meridional, que diminui gradualmente até à peneplanície alentejana?",
    options: [
      "Entre os 500 e os 800 metros",
      "Entre os 100 e os 200 metros",
      "Entre os 300 e os 400 metros",
      "Entre os 800 e os 1200 metros",
    ],
    correctIndex: 2,
    glossaryHint:
      "Meseta meridional: área planáltica a sul da Cordilheira Central, com superfícies suavemente onduladas.",
    geographerTip:
      "A meseta meridional é mais baixa do que a setentrional e termina no setor mais baixo de toda a meseta, o Alentejo.",
    explanation:
      "A meseta meridional é uma área planáltica entre os 300 e os 400 metros, que desce até à peneplanície alentejana.",
  },
  {
    id: 46,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "Que lagoa é descrita no manual como a mais jovem e mais alta da ilha de São Miguel?",
    options: [
      "Lagoa do Fogo",
      "Lagoa das Sete Cidades",
      "Lagoa Funda",
      "Lagoa Comprida",
    ],
    correctIndex: 0,
    glossaryHint:
      "Caldeira vulcânica: depressão de grandes dimensões no topo de um vulcão, que pode ficar preenchida por água e formar uma lagoa.",
    geographerTip:
      "Esta lagoa ocupa a caldeira do vulcão que dá nome ao maciço da serra de Água de Pau.",
    explanation:
      "A lagoa do Fogo ocupa a caldeira do vulcão do Fogo, no maciço da serra de Água de Pau, e é a mais jovem e mais alta lagoa de São Miguel.",
  },
  {
    id: 47,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "O arquipélago da Madeira é a parte emersa de um grande edifício vulcânico de origem submarina. Que altura tem esse edifício?",
    options: [
      "Cerca de 1,5 quilómetros",
      "Cerca de 2,5 quilómetros",
      "Cerca de 3,5 quilómetros",
      "Mais de 5,5 quilómetros",
    ],
    correctIndex: 3,
    glossaryHint:
      "Parte emersa: porção de uma forma de relevo que se encontra acima do nível do mar.",
    geographerTip:
      "O que vemos acima da água é apenas uma pequena parte de um edifício muito maior, que começa no fundo do oceano.",
    explanation:
      "A Madeira corresponde à parte emersa de um edifício vulcânico submarino com mais de 5,5 km de altura, situado no setor noroeste da placa africana.",
  },
  {
    id: 48,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "Que combinação de fatores explica a intensa escorrência superficial na ilha da Madeira?",
    options: [
      "Rochas calcárias permeáveis e declives suaves",
      "Forte declive das vertentes e rochas basálticas impermeáveis",
      "Plataforma continental larga e rochas graníticas",
      "Vales abertos e solos arenosos muito porosos",
    ],
    correctIndex: 1,
    glossaryHint:
      "Escorrência superficial: movimento da água da chuva à superfície do terreno, em vez de se infiltrar no solo.",
    geographerTip:
      "Pensa no que acontece à água da chuva numa rocha que não a deixa passar, numa encosta muito inclinada.",
    explanation:
      "O forte declive das vertentes das ribeiras, associado à natureza impermeável das rochas basálticas, explica o dinamismo da escorrência, e no inverno muitas ribeiras tornam-se torrenciais.",
  },
  {
    id: 49,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "Segundo o manual, em quanto, no mínimo, a temperatura de uma nascente termal deve superar a temperatura ambiente?",
    options: [
      "Em mais de 1 °C",
      "Em mais de 2 °C",
      "Em mais de 4 °C",
      "Em mais de 8 °C",
    ],
    correctIndex: 2,
    glossaryHint:
      "Nascentes termais: nascentes de água com substâncias minerais dissolvidas e de elevado valor medicinal.",
    geographerTip:
      "O critério é a diferença de temperatura em relação ao ambiente, e não a temperatura da água em si.",
    explanation:
      "As nascentes termais têm uma temperatura superior à ambiente em pelo menos mais de 4 °C e contêm substâncias minerais dissolvidas de elevado valor medicinal.",
  },
  {
    id: 50,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "Qual das centrais geotérmicas açorianas está em funcionamento desde 1994?",
    options: [
      "Ribeira Grande",
      "Pico Vermelho",
      "Pico Alto",
      "Sete Cidades",
    ],
    correctIndex: 0,
    glossaryHint:
      "Potência instalada: capacidade máxima de produção de eletricidade de uma central, medida em megawatts (MW).",
    geographerTip:
      "Das três centrais referidas, uma está na ilha Terceira e as outras duas em São Miguel; procura a mais antiga e também a de maior potência.",
    explanation:
      "A central da Ribeira Grande, em São Miguel, funciona desde 1994 e tem 15,8 MW, sendo a mais antiga e potente das três.",
  },
  {
    id: 51,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "Até que ano funcionou a mina de antracite de Pejão, em Castelo de Paiva?",
    options: [
      "1940",
      "1957",
      "1970",
      "1994",
    ],
    correctIndex: 3,
    glossaryHint:
      "Antracite: variedade de carvão extraída nas minas do norte do país, referida no manual junto com a hulha e a lenhite.",
    geographerTip:
      "Não a confundas com a mina de São Pedro da Cova, que encerrou mais cedo; a de Pejão foi a última a fechar.",
    explanation:
      "A mina de Pejão funcionou até 1994, enquanto a de São Pedro da Cova (Gondomar) encerrou em 1970.",
  },
  {
    id: 52,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "De que país Portugal importa a maior parte do carvão que consome, com 83% do total?",
    options: [
      "Rússia",
      "Colômbia",
      "Austrália",
      "Estados Unidos da América",
    ],
    correctIndex: 1,
    glossaryHint:
      "Carvão: recurso energético não renovável, rocha orgânica de cor negra, constituída por carbono e com propriedades combustíveis.",
    geographerTip:
      "O manual indica que todo o carvão usado em Portugal é importado, e que esse país sul-americano lidera de forma muito destacada.",
    explanation:
      "O carvão utilizado em Portugal é totalmente importado e 83% vem da Colômbia, seguindo-se países como EUA, Rússia, Canadá, Espanha e Austrália.",
  },
  {
    id: 53,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "Que estância termal gerou o maior valor económico em Portugal continental em 2018?",
    options: [
      "Caldas de Monchique",
      "Caldas de Chaves",
      "São Pedro do Sul",
      "Luso",
    ],
    correctIndex: 2,
    glossaryHint:
      "Aquistas: pessoas que frequentam as estâncias termais para tratamento, prevenção de doenças ou bem-estar.",
    geographerTip:
      "A estância com mais inscrições não foi a que gerou mais receitas, por isso compara os dois indicadores do quadro.",
    explanation:
      "As termas de São Pedro do Sul destacaram-se pelo valor económico gerado, mais de 4 milhões de euros, embora Caldas de Monchique tivessem mais inscrições.",
  },
  {
    id: 54,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "Qual foi o subsetor da indústria extrativa com maior peso no total (41,6%) em 2017?",
    options: [
      "Minerais metálicos",
      "Minerais para construção",
      "Águas minerais e de nascente",
      "Minerais industriais",
    ],
    correctIndex: 0,
    glossaryHint:
      "Indústria extrativa: ramo da indústria que explora recursos em estado bruto diretamente da Natureza.",
    geographerTip:
      "Não escolhas o subsetor com mais emprego ou maior volume de produção, mas o que gera maior valor.",
    explanation:
      "Os minerais metálicos pesaram 41,6% no total e são o subsetor com maior valor de produção, apesar de o volume e o emprego serem superiores nos minerais para construção.",
  },
  {
    id: 55,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "Qual é a natureza geológica da serra de Sintra, na Orla Ocidental?",
    options: [
      "Calcária",
      "Basáltica",
      "Xistosa",
      "Granítica",
    ],
    correctIndex: 3,
    glossaryHint:
      "Orla Ocidental: unidade morfoestrutural formada pela acumulação de sedimentos originados pela erosão do Maciço Hespérico.",
    geographerTip:
      "A serra da Arrábida tem natureza calcária; a serra de Sintra tem natureza diferente, a mesma de várias serras do norte e do centro.",
    explanation:
      "A serra de Sintra tem natureza granítica, ao contrário da serra da Arrábida, que é calcária.",
  },
  {
    id: 56,
    prize: "",
    difficulty: "dificil",
    topic: "Litoral & ZEE",
    prompt: "Que percentagem dos fundos marinhos é constituída pela plataforma continental, apesar da sua grande riqueza piscícola?",
    options: [
      "Cerca de 1%",
      "Cerca de 10%",
      "Cerca de 30%",
      "Cerca de 50%",
    ],
    correctIndex: 1,
    glossaryHint:
      "Plâncton: micro-organismos de origem vegetal e animal que constituem a base da alimentação das espécies piscícolas.",
    geographerTip:
      "A riqueza em pescado não depende da área ocupada, mas de fatores como a luz, a oxigenação e o plâncton transportado pelos rios.",
    explanation:
      "A plataforma continental ocupa apenas cerca de 10% dos fundos marinhos, mas concentra grande parte do pescado devido à baixa profundidade e à abundância de plâncton.",
  },
  {
    id: 57,
    prize: "",
    difficulty: "dificil",
    topic: "Litoral & ZEE",
    prompt: "Que posição ocupa a ZEE portuguesa entre as maiores da União Europeia?",
    options: [
      "A maior",
      "A segunda maior",
      "A terceira maior",
      "A quinta maior",
    ],
    correctIndex: 2,
    glossaryHint:
      "ZEE: área marítima na qual os estados costeiros têm direito de exploração, gestão e conservação dos recursos naturais.",
    geographerTip:
      "Só dois países da UE têm uma ZEE maior do que a portuguesa; um deles é a França.",
    explanation:
      "A ZEE portuguesa é a 3.ª maior da UE, só ultrapassada pela França e pela Dinamarca, e a 20.ª maior do mundo.",
  },
  {
    id: 58,
    prize: "",
    difficulty: "dificil",
    topic: "Litoral & ZEE",
    prompt: "Entre que valores de declive se define uma arriba?",
    options: [
      "Entre 15° e 90°",
      "Entre 5° e 45°",
      "Entre 0° e 15°",
      "Entre 30° e 60°",
    ],
    correctIndex: 0,
    glossaryHint:
      "Arriba: costa de altitude variável, exposta à ação erosiva do mar, que pode ser alta e escarpada ou mais baixa.",
    geographerTip:
      "O declive vai desde uma inclinação moderada até à vertical perfeita, que corresponde ao valor máximo possível.",
    explanation:
      "Uma arriba é uma costa com forte declive, de 15° a 90°, e de altitude variável, exposta à ação erosiva do mar.",
  },
  {
    id: 59,
    prize: "",
    difficulty: "dificil",
    topic: "Litoral & ZEE",
    prompt: "Entre que profundidades se estende, sensivelmente, o talude continental?",
    options: [
      "Entre 0 e 200 metros",
      "Entre 200 e 1000 metros",
      "Entre 1000 e 5000 metros",
      "Entre 200 e 3000 metros",
    ],
    correctIndex: 3,
    glossaryHint:
      "Talude continental: vertente submarina de forte declive que liga a plataforma continental à planície abissal.",
    geographerTip:
      "O talude começa exatamente onde termina a plataforma continental, ou seja, na profundidade em que esta acaba.",
    explanation:
      "O talude continental estende-se desde os 200 até aos 3000 metros de profundidade, sensivelmente, e é uma vertente de forte declive.",
  },
  {
    id: 60,
    prize: "",
    difficulty: "dificil",
    topic: "Litoral & ZEE",
    prompt: "Em que situação é que uma arriba passa a designar-se arriba fóssil?",
    options: [
      "Quando é ocupada por construções urbanas",
      "Quando o mar deixa de conseguir atingi-la",
      "Quando é formada por rochas sedimentares antigas",
      "Quando a sua base é desgastada pelas ondas",
    ],
    correctIndex: 1,
    glossaryHint:
      "Plataforma de abrasão: superfície pedregosa formada pelos fragmentos que se acumulam na base de uma arriba após os desmoronamentos.",
    geographerTip:
      "Repara na inclinação e no alargamento progressivo da plataforma de abrasão: vai enfraquecendo a força das ondas até que estas deixam de chegar à arriba.",
    explanation:
      "Com o alargamento da plataforma de abrasão, as ondas atingem a base da arriba com menos intensidade, até o mar deixar de a atingir, e ela torna-se uma arriba fóssil.",
  },

  // =========================================================
  // FÁCEIS — 61 a 80
  // =========================================================
  {
    id: 61,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Que acontecimento geológico deu origem à cordilheira dos Alpes?",
    options: [
      "A erupção de vários vulcões submarinos",
      "A colisão das placas euroasiática e africana",
      "O afastamento das placas americana e africana",
      "A ação erosiva dos glaciares do Norte da Europa",
    ],
    correctIndex: 1,
    glossaryHint:
      "Alpes: cordilheira mais extensa da Europa, que atravessa vários países e tem o Monte Branco como ponto mais alto.",
    geographerTip:
      "Cordilheiras de cumes pontiagudos e muito elevados são formações recentes, associadas ao encontro de grandes blocos da crosta.",
    explanation:
      "Os Alpes resultaram da colisão das placas tectónicas euroasiática e africana.",
  },
  {
    id: 62,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Que planalto se destaca, pela sua grande extensão, entre os principais planaltos do centro da Europa?",
    options: [
      "Meseta Ibérica",
      "Maciço Central",
      "Maciço da Boémia",
      "Planalto Central Russo",
    ],
    correctIndex: 3,
    glossaryHint:
      "Grande Planície Europeia: conjunto de planícies que ocupa grande parte do território europeu, interrompido por cordilheiras antigas.",
    geographerTip:
      "O nome do planalto indica o país onde se localiza a sua maior parte.",
    explanation:
      "No centro do continente localizam-se os principais planaltos europeus e o Planalto Central Russo destaca-se pela sua grande extensão.",
  },
  {
    id: 63,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Qual é o rio mais extenso entre os principais rios europeus apresentados no manual?",
    options: [
      "Volga",
      "Danúbio",
      "Dniepre",
      "Reno",
    ],
    correctIndex: 0,
    glossaryHint:
      "Foz: local onde um rio desagua, seja no mar ou noutro rio.",
    geographerTip:
      "Compara os valores em quilómetros do quadro dos rios europeus: o maior ultrapassa os 3500 km.",
    explanation:
      "O Volga, com 3688 km, é o rio mais extenso do quadro e desagua no mar Cáspio.",
  },
  {
    id: 64,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Onde se localiza a foz do rio Guadiana?",
    options: [
      "Sanlúcar de Barrameda",
      "Setúbal",
      "Vila Real de Santo António/Ayamonte",
      "Vila Nova de Milfontes",
    ],
    correctIndex: 2,
    glossaryHint:
      "Foz: local onde um rio desagua, seja no mar ou noutro rio.",
    geographerTip:
      "Pensa na localidade algarvia que fica em frente de uma localidade espanhola, junto ao oceano Atlântico.",
    explanation:
      "O Guadiana nasce nas lagunas de Ruidera e desagua no Atlântico, em Vila Real de Santo António/Ayamonte.",
  },
  {
    id: 65,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Como se chama a área de maior altitude que define a fronteira entre duas bacias hidrográficas adjacentes?",
    options: [
      "Bacia hidrográfica",
      "Interflúvio",
      "Rede hidrográfica",
      "Perfil topográfico",
    ],
    correctIndex: 1,
    glossaryHint:
      "Cada bacia hidrográfica é a área drenada por um rio principal e pelos seus afluentes.",
    geographerTip:
      "Imagina a linha de cumeada que decide para que lado corre a água da chuva.",
    explanation:
      "O interflúvio é a área mais elevada que separa duas bacias hidrográficas vizinhas.",
  },
  {
    id: 66,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Quantas bacias hidrográficas partilha Portugal com Espanha?",
    options: [
      "Cinco",
      "Três",
      "Quatro",
      "Sete",
    ],
    correctIndex: 0,
    glossaryHint:
      "Bacia hidrográfica partilhada: área drenada por rios que atravessam a fronteira entre Portugal e Espanha.",
    geographerTip:
      "Pensa nos grandes rios do país cuja nascente fica em Espanha, como o Douro e o Tejo.",
    explanation:
      "Portugal partilha cinco bacias hidrográficas com Espanha, onde correm os principais rios do país, designados luso-espanhóis.",
  },
  {
    id: 67,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Que duas planícies aluviais se destacam no litoral do centro-norte de Portugal continental?",
    options: [
      "Cávado e Lima",
      "Minho e Douro",
      "Guadiana e Mira",
      "Vouga e Mondego",
    ],
    correctIndex: 3,
    glossaryHint:
      "Litoral: faixa de terreno em contacto com o mar, onde os ambientes marinho e terrestre se interpenetram.",
    geographerTip:
      "Procura os rios que desaguam em Aveiro e na Figueira da Foz.",
    explanation:
      "No litoral predominam as planícies, com destaque para as planícies aluviais do Vouga e do Mondego.",
  },
  {
    id: 68,
    prize: "",
    difficulty: "facil",
    topic: "Energia & Geologia",
    prompt: "Como se chama a água adequada para consumo humano no seu estado natural, considerada bacteriologicamente própria para esse fim?",
    options: [
      "Água mineral natural",
      "Água termal",
      "Água de nascente",
      "Água potável tratada",
    ],
    correctIndex: 2,
    glossaryHint:
      "Hidrominerais: recursos do subsolo que incluem as águas minerais naturais, as águas de nascente e as águas termais.",
    geographerTip:
      "Esta água não precisa de tratamento: é própria para consumo tal como sai da natureza.",
    explanation:
      "A água de nascente é adequada para o consumo humano no seu estado natural, ao contrário da água mineral natural, que tem características específicas ligadas aos minerais do subsolo.",
  },
  {
    id: 69,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Porque se localizam sobretudo a norte do rio Tejo as unidades de exploração e engarrafamento de águas?",
    options: [
      "Porque aí o clima é mais quente e seco",
      "Porque aí há mais precipitação e água subterrânea",
      "Porque aí o relevo é mais plano e baixo",
      "Porque aí existem mais centrais geotérmicas",
    ],
    correctIndex: 1,
    glossaryHint:
      "Infiltração: processo pelo qual a água da precipitação penetra no solo.",
    geographerTip:
      "Pensa no que alimenta a água subterrânea: a chuva que se infiltra no solo.",
    explanation:
      "A norte do Tejo registam-se elevados valores de precipitação, que geram uma maior disponibilidade hídrica subterrânea.",
  },
  {
    id: 70,
    prize: "",
    difficulty: "facil",
    topic: "Energia & Geologia",
    prompt: "Que minério, usado nas baterias de carros elétricos, computadores e telemóveis, tem em Portugal a maior reserva da Europa?",
    options: [
      "Lítio",
      "Volfrâmio",
      "Estanho",
      "Urânio",
    ],
    correctIndex: 0,
    glossaryHint:
      "Baterias: dispositivos que armazenam energia elétrica, usados em carros elétricos, computadores e telemóveis.",
    geographerTip:
      "Exclui o urânio, que é radioativo, e o volfrâmio, que serve para produzir aços duros.",
    explanation:
      "Portugal tem a maior reserva de lítio da Europa, cuja exploração futura pode trazer investimento e emprego, mas também impactes ambientais.",
  },
  {
    id: 71,
    prize: "",
    difficulty: "facil",
    topic: "Energia & Geologia",
    prompt: "De que país veio, em 2018, a maior parte (43%) do gás natural consumido em Portugal?",
    options: [
      "Nigéria",
      "Guiné Equatorial",
      "Rússia",
      "Argélia",
    ],
    correctIndex: 3,
    glossaryHint:
      "Gasodutos: condutas por onde o gás natural é transportado por terra, de um país para outro.",
    geographerTip:
      "O gás chega do Norte de África através de gasodutos, passando por Espanha.",
    explanation:
      "A Argélia foi o principal fornecedor de gás natural de Portugal em 2018, com 43% do total, seguindo-se a Nigéria e a Guiné Equatorial.",
  },
  {
    id: 72,
    prize: "",
    difficulty: "facil",
    topic: "Energia & Geologia",
    prompt: "A partir de que ano se verificou uma redução do consumo energético em Portugal?",
    options: [
      "1970",
      "1997",
      "2006",
      "2017",
    ],
    correctIndex: 2,
    glossaryHint:
      "Energia primária: energia obtida da transformação direta das fontes energéticas, como o carvão, o petróleo ou a geotermia.",
    geographerTip:
      "Foi nesse ano que o consumo deixou de crescer, em contraste com o aumento verificado desde 1970.",
    explanation:
      "A partir de 2006 o consumo energético diminuiu (30,2% entre 2006 e 2017), devido à recessão económica, à neutralidade carbónica e à transição para as renováveis.",
  },
  {
    id: 73,
    prize: "",
    difficulty: "facil",
    topic: "Litoral & ZEE",
    prompt: "Como se designa o tipo de costa baixa e geralmente arenosa, onde são comuns os sistemas dunares?",
    options: [
      "Costa de arriba",
      "Costa de praia",
      "Costa alta e rochosa",
      "Costa de recife",
    ],
    correctIndex: 1,
    glossaryHint:
      "Sedimentos não consolidados: materiais soltos, como areias e calhaus, acumulados pela ação das ondas e das marés.",
    geographerTip:
      "As rochas mais brandas, como as argilas, originam este tipo de costa, ao contrário dos granitos, xistos e calcários.",
    explanation:
      "A costa de praia é baixa e arenosa e surge nos troços costeiros formados por rochas mais brandas.",
  },
  {
    id: 74,
    prize: "",
    difficulty: "facil",
    topic: "Litoral & ZEE",
    prompt: "Que praia constitui exceção ao predomínio de arribas altas nos arquipélagos dos Açores e da Madeira?",
    options: [
      "Praia de Porto Santo",
      "Praia do Labrego",
      "Praia da Nazaré",
      "Praia de Peniche",
    ],
    correctIndex: 0,
    glossaryHint:
      "Natureza vulcânica: nos arquipélagos, a costa é quase inteiramente dominada por arribas altas e declivosas.",
    geographerTip:
      "A praia procurada fica numa ilha do arquipélago da Madeira e não no continente.",
    explanation:
      "A praia de Porto Santo é a grande exceção às arribas altas e declivosas dos arquipélagos, a par de pequenas praias de areia negra e das fajãs.",
  },
  {
    id: 75,
    prize: "",
    difficulty: "facil",
    topic: "Litoral & ZEE",
    prompt: "Que local é referido no manual como exemplo de parque arqueológico subaquático?",
    options: [
      "Baía de Setúbal",
      "Baía de Cascais",
      "Baía de Lagos",
      "Baía de Angra",
    ],
    correctIndex: 3,
    glossaryHint:
      "Património natural: conjunto de elementos naturais de grande valor científico, paisagístico ou de conservação.",
    geographerTip:
      "Este exemplo integra as potencialidades turísticas do alto mar, a par dos roteiros de mergulho recreativo.",
    explanation:
      "A Baía de Angra é o exemplo de parque arqueológico subaquático indicado entre as potencialidades turísticas dos fundos marinhos.",
  },
  {
    id: 76,
    prize: "",
    difficulty: "facil",
    topic: "Energia & Geologia",
    prompt: "Como se chamam as estruturas que emanam água quente vinda do interior da Terra, carregada de metais e minerais?",
    options: [
      "Vulcões de lama",
      "Fumarolas",
      "Chaminés submarinas",
      "Géisers",
    ],
    correctIndex: 2,
    glossaryHint:
      "Relevo submarino: conjunto de formas do fundo do mar, como os vales submarinos, de grande riqueza paisagística e geológica.",
    geographerTip:
      "O nome descreve a forma das colunas que se criam quando os minerais precipitam.",
    explanation:
      "As chaminés submarinas libertam água quente rica em metais e minerais que, ao precipitarem, formam colunas semelhantes a chaminés.",
  },
  {
    id: 77,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Em que ilha açoriana se encontram a Lagoa Funda e a Lagoa Comprida, formadas em crateras de erupções vulcânicas?",
    options: [
      "Pico",
      "Flores",
      "Terceira",
      "São Jorge",
    ],
    correctIndex: 1,
    glossaryHint:
      "Cones vulcânicos e caldeiras: as formas de relevo mais importantes na paisagem açoriana.",
    geographerTip:
      "Consulta o mapa dos Açores e procura a ilha vizinha do Corvo.",
    explanation:
      "A Lagoa Funda e a Lagoa Comprida situam-se na ilha das Flores e ocupam crateras originadas por erupções vulcânicas.",
  },
  {
    id: 78,
    prize: "",
    difficulty: "facil",
    topic: "Energia & Geologia",
    prompt: "Porque se localizam geralmente as indústrias cimenteiras nas imediações das pedreiras?",
    options: [
      "Para evitar custos com o transporte das matérias-primas",
      "Para aproveitar a proximidade das termas e estâncias",
      "Para facilitar a exportação por via marítima",
      "Para ficar mais perto dos grandes centros urbanos",
    ],
    correctIndex: 0,
    glossaryHint:
      "Minerais para cimento e cal: transformados na indústria cimenteira para serem usados na construção civil, estando entre os menos rentáveis.",
    geographerTip:
      "Pensa no custo de transportar rochas pesadas por longas distâncias.",
    explanation:
      "Como estes minerais são dos menos rentáveis, as cimenteiras instalam-se perto das pedreiras para rentabilizar a produção e evitar custos de transporte.",
  },
  {
    id: 79,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Qual é o ponto mais alto da ilha da Madeira?",
    options: [
      "Pico do Areeiro",
      "Pico das Torres",
      "Pico Ruivo do Paul",
      "Pico Ruivo",
    ],
    correctIndex: 3,
    glossaryHint:
      "Cordilheira Central da Madeira: relevo de orientação este-oeste que separa as vertentes da costa norte das da costa sul.",
    geographerTip:
      "Compara com atenção as altitudes assinaladas no mapa hipsométrico do arquipélago.",
    explanation:
      "O Pico Ruivo, com 1861 metros, é o ponto mais alto da ilha da Madeira.",
  },
  {
    id: 80,
    prize: "",
    difficulty: "facil",
    topic: "Litoral & ZEE",
    prompt: "Como se designa a quantidade máxima de capturas de determinada espécie autorizada à frota pesqueira de um país?",
    options: [
      "Zona económica exclusiva",
      "Plataforma continental",
      "Quotas de pesca",
      "Ordenamento da orla costeira",
    ],
    correctIndex: 2,
    glossaryHint:
      "A Política Comum de Pescas regula técnicas e áreas de pesca para as diferentes espécies, de modo a combater a sobre-exploração.",
    geographerTip:
      "Pensa no limite imposto para evitar a sobrepesca de cada espécie.",
    explanation:
      "As quotas de pesca definem o máximo de capturas permitido a cada país para determinada espécie, contribuindo para a exploração sustentável.",
  },

  // =========================================================
  // MÉDIAS — 81 a 100
  // =========================================================
  {
    id: 81,
    prize: "",
    difficulty: "medio",
    topic: "Relevo & Hidrografia",
    prompt: "O que distingue os Montes Escandinavos e Urais das cordilheiras do sul da Europa?",
    options: [
      "São cordilheiras muito recentes, de cumes pontiagudos",
      "São formações vulcânicas ainda em plena atividade",
      "São cordilheiras muito antigas, de cumes nivelados pela erosão",
      "São sistemas montanhosos com altitudes superiores a 5000 metros",
    ],
    correctIndex: 2,
    glossaryHint:
      "Erosão: processo de desgaste do relevo da superfície terrestre por ação de agentes externos, como a temperatura, o vento, a água e o gelo.",
    geographerTip:
      "Quanto mais antiga é uma cordilheira, mais tempo teve para ser desgastada, e o aspeto dos cumes revela essa idade.",
    explanation:
      "Os Montes Escandinavos e Urais são cordilheiras muito antigas, com cumes nivelados por milhares de anos de erosão, ao contrário das formações mais recentes do sul da Europa.",
  },
  {
    id: 82,
    prize: "",
    difficulty: "medio",
    topic: "Relevo & Hidrografia",
    prompt: "Que rio nasce na Floresta Negra, na Alemanha, e desagua no mar Negro?",
    options: [
      "Danúbio",
      "Dniepre",
      "Reno",
      "Elba",
    ],
    correctIndex: 0,
    glossaryHint:
      "Vertente hidrográfica: conjunto de rios que desaguam no mesmo oceano ou mar, como o Atlântico, o Mediterrâneo ou o mar Negro.",
    geographerTip:
      "Este rio atravessa dez países e é o mais extenso entre os rios que desaguam no mar Negro, com 2845 km.",
    explanation:
      "O Danúbio nasce na Floresta Negra e desagua no mar Negro, depois de atravessar países como a Áustria, a Hungria, a Sérvia e a Roménia.",
  },
  {
    id: 83,
    prize: "",
    difficulty: "medio",
    topic: "Relevo & Hidrografia",
    prompt: "Qual é o ponto mais alto da Cordilheira Cantábrica, segundo o quadro dos sistemas montanhosos da Península Ibérica?",
    options: [
      "Pico Almanzor",
      "Moncayo",
      "Mulhacén",
      "Torre de Cerredo",
    ],
    correctIndex: 3,
    glossaryHint:
      "Cordilheira Cantábrica: sistema montanhoso que rodeia a península a norte, junto ao mar com o mesmo nome.",
    geographerTip:
      "Procura no quadro o maciço dos Picos da Europa, no norte da península, e descarta os picos do Sistema Ibérico e da Cordilheira Bética.",
    explanation:
      "A Torre de Cerredo, nos Picos da Europa, é o ponto mais alto da Cordilheira Cantábrica, com 2650 metros.",
  },
  {
    id: 84,
    prize: "",
    difficulty: "medio",
    topic: "Relevo & Hidrografia",
    prompt: "Que rio ibérico nasce na serra de Cazorla, na Cordilheira Bética?",
    options: [
      "Ebro",
      "Guadalquivir",
      "Guadiana",
      "Douro",
    ],
    correctIndex: 1,
    glossaryHint:
      "Cordilheira Bética: sistema montanhoso do sul da península, onde se encontra a serra Nevada.",
    geographerTip:
      "Este rio atravessa apenas Espanha e a sua foz fica em Sanlúcar de Barrameda, no Atlântico.",
    explanation:
      "O Guadalquivir nasce na serra de Cazorla, na Cordilheira Bética, e desagua no oceano Atlântico, em Sanlúcar de Barrameda.",
  },
  {
    id: 85,
    prize: "",
    difficulty: "medio",
    topic: "Relevo & Hidrografia",
    prompt: "Porque existem cursos de água subterrâneos nos maciços calcários?",
    options: [
      "Porque a rocha é muito dura e resistente à erosão",
      "Porque estas serras se localizam sempre junto ao litoral",
      "Porque a rocha é muito permeável e favorece a infiltração",
      "Porque a rocha é impermeável e retém a água à superfície",
    ],
    correctIndex: 2,
    glossaryHint:
      "Infiltração: processo pelo qual a água da precipitação, da fusão da neve ou da irrigação penetra no solo.",
    geographerTip:
      "Se a água da chuva desaparece para dentro da rocha em vez de correr à superfície, a rocha deixa-se atravessar facilmente.",
    explanation:
      "O calcário é uma rocha muito permeável, que favorece a infiltração, daí a existência de galerias e cursos de água subterrâneos associados à erosão cársica.",
  },
  {
    id: 86,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Que unidade morfoestrutural contém a maioria das jazidas de sal-gema e de caulino?",
    options: [
      "Maciço Hespérico",
      "Orla Ocidental",
      "Bacias Sedimentares do Tejo e do Sado",
      "Orla Meridional",
    ],
    correctIndex: 3,
    glossaryHint:
      "Minerais não metálicos: constituídos por substâncias não metálicas, como o quartzo, o sal-gema, o gesso, o feldspato e o caulino.",
    geographerTip:
      "Esta unidade corresponde a uma faixa baixa, junto ao Algarve, onde predominam as rochas sedimentares.",
    explanation:
      "A Orla Meridional, onde predominam areias, arenitos, calcários, margas e argilas, contém a maioria das jazidas de sal-gema e de caulino.",
  },
  {
    id: 87,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Em que ilha açoriana se destacam os fenómenos de vulcanismo secundário das Furnas, como os campos de fumarolas?",
    options: [
      "São Miguel",
      "Faial",
      "Pico",
      "Terceira",
    ],
    correctIndex: 0,
    glossaryHint:
      "Vulcanismo secundário: libertação de gases e águas a temperaturas elevadas, como géisers, fumarolas e nascentes termais.",
    geographerTip:
      "Repara que os vulcões do Fogo e das Furnas, com nascentes termais, partilham a mesma ilha.",
    explanation:
      "Os fenómenos de vulcanismo secundário das Furnas, como as fumarolas e as nascentes termais, ocorrem na ilha de São Miguel.",
  },
  {
    id: 88,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Que vantagem distingue a energia geotérmica de outras renováveis, como a eólica ou a solar?",
    options: [
      "Só produz eletricidade durante o dia",
      "Produz eletricidade 24 horas por dia",
      "Dispensa qualquer investimento inicial",
      "Pode ser transportada para outras regiões",
    ],
    correctIndex: 1,
    glossaryHint:
      "Fontes de energia alternativa: fontes de energia sustentável que existem na Natureza e são essencialmente inesgotáveis.",
    geographerTip:
      "A energia do vento e do sol depende das condições do tempo; o calor do interior da Terra está sempre disponível.",
    explanation:
      "A geotermia permite produzir eletricidade 24 horas por dia, ao contrário da energia eólica ou solar, que dependem do vento e da luz solar.",
  },
  {
    id: 89,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Que fonte de energia teve o maior peso na produção de eletricidade nos Açores entre janeiro e junho de 2022?",
    options: [
      "Geotérmica",
      "Eólica",
      "Fuelóleo",
      "Hídrica",
    ],
    correctIndex: 2,
    glossaryHint:
      "Combustíveis fósseis: fontes de energia que resultam da decomposição de matéria orgânica, há milhões de anos.",
    geographerTip:
      "Observa o gráfico circular: a maior fatia não corresponde a uma fonte renovável.",
    explanation:
      "O fuelóleo representou 56,6% da produção de eletricidade, muito acima da geotérmica, com 21,2%.",
  },
  {
    id: 90,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Em quanto tempo se prevê que se esgotem as reservas de gás natural?",
    options: [
      "Nos próximos 20 anos",
      "Nos próximos 40 anos",
      "Nos próximos 100 anos",
      "Nos próximos 60 anos",
    ],
    correctIndex: 3,
    glossaryHint:
      "Recursos não renováveis: recursos cujas reservas são limitadas e cuja exploração pode conduzir ao seu esgotamento.",
    geographerTip:
      "O prazo previsto para o gás natural é superior ao do petróleo, que se esgotará mais cedo.",
    explanation:
      "Prevê-se que as reservas de gás natural se esgotem nos próximos 60 anos, enquanto o petróleo deverá esgotar-se em 30 a 40 anos.",
  },
  {
    id: 91,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Que fator contribuiu para o aumento das exportações da indústria extrativa portuguesa?",
    options: [
      "O aumento das cotações dos minerais metálicos, como o cobre",
      "O aumento da importação de hulha",
      "O encerramento das pedreiras de granito",
      "A diminuição da procura de rochas ornamentais",
    ],
    correctIndex: 0,
    glossaryHint:
      "Cotação: valor de mercado de um recurso, que varia ao longo do tempo consoante a procura internacional.",
    geographerTip:
      "As exportações sobem quando os produtos que o país vende valem mais ou se vendem mais lá fora.",
    explanation:
      "As exportações aumentaram devido à subida das cotações dos minerais metálicos, nomeadamente do cobre, e ao aumento das exportações de granitos e de rochas semelhantes.",
  },
  {
    id: 92,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Porque deixou de ser apropriado designar os agregados por «inertes»?",
    options: [
      "Porque são materiais sem aplicação na construção",
      "Porque as partículas reagem com as propriedades cimentícias do betão",
      "Porque são extraídos apenas em minas subterrâneas",
      "Porque derivam sempre de rochas de origem vulcânica",
    ],
    correctIndex: 1,
    glossaryHint:
      "Agregados: materiais granulares, sem forma e volume definidos, usados na produção de argamassas e betões, como a pedra britada e as areias.",
    geographerTip:
      "O termo «inerte» significa que não reage; pensa no que acontece quando estes materiais são misturados no betão.",
    explanation:
      "As partículas das rochas possuem propriedades físicas, térmicas e por vezes químicas que reagem com o betão, pelo que não podem ser consideradas minerais «inativos».",
  },
  {
    id: 93,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Em que regiões são essencialmente explorados os minerais industriais?",
    options: [
      "Alentejo e Algarve",
      "Lisboa e Açores",
      "Norte e Centro",
      "Madeira e Alentejo",
    ],
    correctIndex: 2,
    glossaryHint:
      "Minerais industriais: recursos como a argila, o caulino, o quartzo, o feldspato, o pegmatito de lítio e o sal-gema.",
    geographerTip:
      "As regiões do Alentejo e do Centro destacam-se nos minérios metálicos; os minerais industriais concentram-se noutras duas regiões do continente.",
    explanation:
      "Os minerais industriais, como a argila, o caulino, o quartzo e o feldspato, são explorados sobretudo nas regiões Norte e Centro.",
  },
  {
    id: 94,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Em que jazidas era extraída a hulha em Portugal, até à exploração terminar em 1940?",
    options: [
      "Pejão, em Castelo de Paiva",
      "São Pedro da Cova, em Gondomar",
      "Porto de Mós, na Batalha",
      "Santa Susana, em Alcácer do Sal",
    ],
    correctIndex: 3,
    glossaryHint:
      "Hulha e lenhite: variedades de carvão exploradas em jazidas do centro e sul do país.",
    geographerTip:
      "Não confundas com a antracite, que era explorada mais a norte; a hulha vinha de uma jazida a sul do Tejo.",
    explanation:
      "A extração de hulha fazia-se nas jazidas de Santa Susana, em Alcácer do Sal, enquanto a lenhite era explorada em Santarém, Porto de Mós e Batalha.",
  },
  {
    id: 95,
    prize: "",
    difficulty: "medio",
    topic: "Litoral & ZEE",
    prompt: "Que tipo de pesca predomina em Portugal em consequência da plataforma continental estreita?",
    options: [
      "Pesca local e costeira",
      "Pesca de longo curso",
      "Pesca industrial em alto mar",
      "Aquicultura intensiva",
    ],
    correctIndex: 0,
    glossaryHint:
      "Recursos piscícolas: peixes e outras espécies que se encontram no mar e são capturados pela atividade piscatória.",
    geographerTip:
      "Uma plataforma estreita limita a quantidade e a diversidade de peixe disponível ao largo da costa.",
    explanation:
      "Predominam a pesca local e costeira, com baixo volume de capturas, o que obriga o país a importar peixe para satisfazer o consumo interno.",
  },
  {
    id: 96,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Segundo o manual, com base em que três critérios são avaliados os recursos naturais?",
    options: [
      "Conteúdo, localização e preço",
      "Conteúdo, disponibilidade e importância estratégica",
      "Origem, extensão e rentabilidade",
      "Renovação, poluição e custo de extração",
    ],
    correctIndex: 1,
    glossaryHint:
      "Recursos naturais: bens que a Natureza disponibiliza e que o ser humano utiliza para a sua sobrevivência e evolução social.",
    geographerTip:
      "Um dos critérios distingue os recursos renováveis dos não renováveis; outro diz respeito ao tipo de recurso (geológico, biológico, etc.).",
    explanation:
      "Os recursos naturais são avaliados pelo conteúdo (geológicos, pedológicos, biológicos e climáticos), pela disponibilidade e pela importância estratégica.",
  },
  {
    id: 97,
    prize: "",
    difficulty: "medio",
    topic: "Litoral & ZEE",
    prompt: "Que vantagem do turismo náutico é referida em relação ao turismo balnear?",
    options: [
      "Concentra a procura apenas nos meses de verão",
      "Reduz a necessidade de infraestruturas portuárias",
      "Diversifica a oferta turística, reduzindo a sazonalidade",
      "Dispensa a criação de empregos nas comunidades locais",
    ],
    correctIndex: 2,
    glossaryHint:
      "Sazonalidade: concentração da procura turística em determinadas épocas do ano.",
    geographerTip:
      "O turismo balnear depende do sol e da praia; pensa que atividades náuticas podem acontecer em mais épocas do ano.",
    explanation:
      "O turismo náutico diversifica a oferta turística e reduz a sazonalidade associada ao turismo balnear, além de criar empregos e complementar a atividade piscatória.",
  },
  {
    id: 98,
    prize: "",
    difficulty: "medio",
    topic: "Litoral & ZEE",
    prompt: "Que técnicas de pesca ameaçam a viabilidade ecológica de longo prazo das comunidades piscatórias?",
    options: [
      "Pesca à linha e anzol",
      "Pesca com armadilhas e covos",
      "Pesca artesanal à cana",
      "Técnicas de arrasto e cerco",
    ],
    correctIndex: 3,
    glossaryHint:
      "Sobre-exploração: captura de recursos piscatórios acima da capacidade de regeneração das espécies.",
    geographerTip:
      "Pensa nas técnicas que capturam grandes quantidades de peixe de uma só vez e que são muito pouco seletivas.",
    explanation:
      "As técnicas de arrasto e de cerco, a par da sobre-exploração, comprometem a viabilidade ecológica das comunidades piscatórias.",
  },
  {
    id: 99,
    prize: "",
    difficulty: "medio",
    topic: "Litoral & ZEE",
    prompt: "O que são os POC, dados como exemplo de instrumentos de ordenamento da orla costeira?",
    options: [
      "Programas da Orla Costeira",
      "Planos de Ordenamento Cultural",
      "Portos Oceânicos Comerciais",
      "Projetos de Obras Costeiras",
    ],
    correctIndex: 0,
    glossaryHint:
      "Sigla de instrumentos legais utilizados para valorizar e gerir os recursos das áreas costeiras.",
    geographerTip:
      "O nome completo desta sigla refere a faixa de contacto entre a terra e o mar.",
    explanation:
      "Os POC são os Programas da Orla Costeira, instrumentos legais para a melhoria, valorização e gestão dos recursos das áreas costeiras.",
  },
  {
    id: 100,
    prize: "",
    difficulty: "medio",
    topic: "Litoral & ZEE",
    prompt: "Que energias renováveis oceânicas são apontadas como potencialidade da ZEE portuguesa?",
    options: [
      "Nuclear e geotérmica",
      "Eólica offshore flutuante e das ondas",
      "Biomassa e hídrica",
      "Solar térmica e eólica terrestre",
    ],
    correctIndex: 1,
    glossaryHint:
      "Offshore: instalação feita no mar, afastada da costa, onde o vento é geralmente mais forte e constante.",
    geographerTip:
      "Procura as energias que aproveitam diretamente o que o oceano oferece à superfície: o vento sobre o mar e o movimento da água.",
    explanation:
      "A produção de energia eólica offshore flutuante e de ondas, com foco na exportação de energia, é uma das potencialidades da grande extensão da ZEE portuguesa.",
  },

  // =========================================================
  // DIFÍCEIS — 101 a 120
  // =========================================================
  {
    id: 101,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "Segundo o quadro dos principais sistemas montanhosos da Península Ibérica, qual é o ponto de maior altitude?",
    options: [
      "Mulhacén",
      "Pico Almanzor",
      "Teide",
      "Torre de Cerredo",
    ],
    correctIndex: 2,
    glossaryHint:
      "Altitude máxima: cota do ponto mais elevado de um sistema montanhoso, medida em metros acima do nível do mar.",
    geographerTip:
      "Repara que o quadro inclui, além das cordilheiras continentais, um arquipélago de origem vulcânica.",
    explanation:
      "O Teide, nas Canárias, tem 3718 metros e supera o Mulhacén (3478 m), o Pico Almanzor (2592 m) e a Torre de Cerredo (2650 m).",
  },
  {
    id: 102,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "Em que mar desagua o rio Vístula, que nasce na Alta Silésia e atravessa a Polónia?",
    options: [
      "Mar Báltico",
      "Mar do Norte",
      "Mar Negro",
      "Mar Adriático",
    ],
    correctIndex: 0,
    glossaryHint:
      "Vertente hidrográfica: conjunto de rios que desaguam no mesmo oceano ou mar.",
    geographerTip:
      "Pensa na posição da Polónia, a norte do continente, e no mar que a banha.",
    explanation:
      "O Vístula, com 1047 km, nasce na Alta Silésia e desagua no mar Báltico, integrando a vertente atlântica do quadro dos rios europeus.",
  },
  {
    id: 103,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "Que rio de 652 km nasce nos Alpes Italianos e desagua no mar Adriático?",
    options: [
      "Ródano",
      "Dniestre",
      "Ebro",
      "Pó",
    ],
    correctIndex: 3,
    glossaryHint:
      "Nascente: local onde um rio tem origem, muitas vezes em regiões de elevada altitude.",
    geographerTip:
      "Este rio atravessa um único país e pertence à vertente mediterrânica; descarta os rios que nascem nos Alpes Suíços.",
    explanation:
      "O Pó nasce nos Alpes Italianos, atravessa apenas a Itália e desagua no mar Adriático.",
  },
  {
    id: 104,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "Que cordilheira europeia atravessa a Bulgária e a Sérvia e tem o Monte Musala como ponto mais alto?",
    options: [
      "Apeninos",
      "Balcãs",
      "Cárpatos",
      "Alpes Dináricos",
    ],
    correctIndex: 1,
    glossaryHint:
      "Europa Meridional: região mais acidentada e montanhosa do continente, com formações geológicas mais recentes do que as do norte.",
    geographerTip:
      "Procura no quadro a cordilheira cujo ponto mais alto tem 2925 metros e que não atravessa a Península Itálica.",
    explanation:
      "A cordilheira dos Balcãs tem como ponto mais alto o Monte Musala, com 2925 metros, e atravessa a Bulgária e a Sérvia.",
  },
  {
    id: 105,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "Qual é a altitude média aproximada do relevo a sul do rio Tejo?",
    options: [
      "Cerca de 150 metros",
      "Cerca de 250 metros",
      "Cerca de 400 metros",
      "Cerca de 650 metros",
    ],
    correctIndex: 1,
    glossaryHint:
      "Contrastes Norte-Sul: diferenças de altitude e de formas de relevo entre as áreas a norte e a sul do Tejo.",
    geographerTip:
      "A norte do Tejo a altitude média ronda os 400 metros; a sul, o valor é bastante inferior.",
    explanation:
      "A sul do Tejo o relevo é suavemente ondulado e as altitudes médias rondam os 250 metros, contra cerca de 400 metros a norte.",
  },
  {
    id: 106,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "A que escala de importância pertencem os minérios de cobre, zinco e estanho da Faixa Piritosa?",
    options: [
      "Escala local",
      "Escala regional",
      "Escala concelhia",
      "Escala nacional",
    ],
    correctIndex: 3,
    glossaryHint:
      "Escala nacional, regional e local: níveis de importância dos recursos minerais, consoante o alcance da sua exploração e do seu mercado.",
    geographerTip:
      "Os recursos desta escala circulam em mercados globalizados e contribuem para a balança de pagamentos pela sua vocação exportadora.",
    explanation:
      "Os minérios da Faixa Piritosa, tal como os mármores do Anticlinal de Estremoz, enquadram-se na escala nacional, ao contrário dos granitos de Bruçó e de Évora, que são locais.",
  },
  {
    id: 107,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "Segundo o documento sobre Fukushima, quantas pessoas foram retiradas da zona após o desastre de março de 2011?",
    options: [
      "160 mil pessoas",
      "16 mil pessoas",
      "60 mil pessoas",
      "260 mil pessoas",
    ],
    correctIndex: 0,
    glossaryHint:
      "Energia nuclear: energia produzida em centrais nucleares, tendo o urânio como base do combustível.",
    geographerTip:
      "O documento refere um terramoto de 8,7 na escala de Richter que gerou um tsunami e deixou a central em ruínas.",
    explanation:
      "O desastre de Fukushima obrigou à retirada de 160 mil pessoas e levou à morte de um dos trabalhadores da central.",
  },
  {
    id: 108,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "Qual foi o valor das saídas (exportações) da indústria extrativa em 2018, segundo o gráfico do comércio internacional?",
    options: [
      "537 milhões de euros",
      "482 milhões de euros",
      "1019 milhões de euros",
      "336 milhões de euros",
    ],
    correctIndex: 2,
    glossaryHint:
      "Saldo da balança comercial: diferença entre o valor das saídas (exportações) e o das entradas (importações).",
    geographerTip:
      "Repara que o saldo de 482 milhões resulta da diferença entre saídas e entradas, o que ajuda a confirmar o valor correto.",
    explanation:
      "As saídas atingiram 1019 milhões de euros em 2018, contra 537 milhões de entradas, o que originou um saldo positivo de 482 milhões.",
  },
  {
    id: 109,
    prize: "",
    difficulty: "dificil",
    topic: "Litoral & ZEE",
    prompt: "Que acidente litoral é referido como exceção às poucas deformações costeiras dos arquipélagos dos Açores e da Madeira?",
    options: [
      "Lido de Faro",
      "Tômbolo de Peniche",
      "Estuário do Sado",
      "Ponta de São Lourenço",
    ],
    correctIndex: 3,
    glossaryHint:
      "Acidentes litorais: reentrâncias e saliências ao longo da faixa costeira, resultantes da ação erosiva do mar.",
    geographerTip:
      "Descarta os acidentes que o manual localiza no continente: um deles fica em Peniche, outro em Faro e outro no estuário do Sado.",
    explanation:
      "Nos arquipélagos há poucas deformações costeiras, com exceção da ponta de São Lourenço, de pequenas baías e de alguns cabos e promontórios.",
  },
  {
    id: 110,
    prize: "",
    difficulty: "dificil",
    topic: "Litoral & ZEE",
    prompt: "Que recurso é associado aos vulcões de lama no mapa da ZEE portuguesa e da proposta de extensão da plataforma continental?",
    options: [
      "Cobalto e telúrio",
      "Manganês e níquel",
      "Metano",
      "Ouro e prata",
    ],
    correctIndex: 2,
    glossaryHint:
      "ZEE: área marítima onde o Estado costeiro tem direito de exploração, gestão e conservação dos recursos naturais.",
    geographerTip:
      "Na legenda do mapa, os minerais metálicos aparecem ligados a crostas, nódulos e sulfuretos; este recurso é de natureza diferente.",
    explanation:
      "Na legenda do mapa, os vulcões de lama estão associados ao metano, ao contrário das crostas e nódulos, que contêm metais como o cobalto e o manganês.",
  },
  {
    id: 111,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "Em que consiste a poluição térmica provocada pelas centrais nucleares?",
    options: [
      "Na emissão de gases de efeito de estufa para a atmosfera",
      "No lançamento nos rios e mares de águas aquecidas usadas no arrefecimento",
      "Na acumulação de resíduos radioativos em armazéns subterrâneos",
      "No aumento da temperatura do solo junto às minas de urânio",
    ],
    correctIndex: 1,
    glossaryHint:
      "Arrefecimento de uma central: processo em que a água circula para retirar calor aos equipamentos durante a produção de eletricidade.",
    geographerTip:
      "O termo «térmica» refere-se a calor; pensa no destino da água depois de aquecida.",
    explanation:
      "As centrais nucleares lançam nos rios e mares as águas a elevadas temperaturas usadas no arrefecimento, o que origina poluição térmica, além da poluição radioativa dos resíduos.",
  },
  {
    id: 112,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "Qual foi o país individual com maior peso na origem do petróleo importado por Portugal em 2018 (dados provisórios)?",
    options: [
      "Rússia",
      "Angola",
      "Azerbaijão",
      "Arábia Saudita",
    ],
    correctIndex: 0,
    glossaryHint:
      "Energia primária: energia obtida da transformação direta de fontes energéticas, como o petróleo.",
    geographerTip:
      "No gráfico circular, ignora a categoria «Outros» e compara apenas as fatias dos países; o maior valor ronda os 20%.",
    explanation:
      "A Rússia representou 20% do petróleo importado, seguida de Angola (16%), Azerbaijão (13%) e Arábia Saudita (10%).",
  },
  {
    id: 113,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "Que problemas de saúde são associados à poluição atmosférica causada pelo rebentamento de explosivos nas minas?",
    options: [
      "Oftalmológicos, respiratórios e alergias",
      "Cardiovasculares e hipertensão",
      "Dermatológicos e queimaduras solares",
      "Digestivos e intoxicações alimentares",
    ],
    correctIndex: 0,
    glossaryHint:
      "Poluição atmosférica: degradação da qualidade do ar, aqui causada por nuvens de poeiras e elevados níveis de ruído.",
    geographerTip:
      "Pensa nos órgãos expostos diretamente ao ar carregado de poeiras: olhos e vias respiratórias.",
    explanation:
      "O rebentamento de explosivos lança poeiras para a atmosfera e provoca ruído elevado, causando problemas oftalmológicos, respiratórios e alergias na população.",
  },
  {
    id: 114,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "O aproveitamento da geotermia é apresentado como exemplo de valorização de que tipo de recursos?",
    options: [
      "Recursos exógenos",
      "Recursos não renováveis",
      "Recursos endógenos",
      "Recursos fósseis",
    ],
    correctIndex: 2,
    glossaryHint:
      "Recursos exógenos: bens ou recursos disponíveis noutro país ou região, que a população tem à sua disposição.",
    geographerTip:
      "Pensa na origem do recurso: o calor existe no subsolo do próprio território, e não vem de fora.",
    explanation:
      "A geotermia é um recurso endógeno, isto é, próprio da região, e a sua valorização reduz a dependência de recursos energéticos exógenos.",
  },
  {
    id: 115,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "Que recurso renovável é descrito como o mais vulnerável, por estar exposto a diversas agressões ambientais?",
    options: [
      "A energia geotérmica",
      "As águas minerais naturais e de nascente",
      "As rochas ornamentais",
      "O carvão",
    ],
    correctIndex: 1,
    glossaryHint:
      "Recursos renováveis: recursos que a Natureza repõe e que não se esgotam, como o sol, o vento e o calor da terra.",
    geographerTip:
      "Um dos recursos da lista nem sequer é renovável; entre os restantes, procura o que depende da qualidade ambiental para se manter.",
    explanation:
      "As águas minerais naturais e de nascente são o recurso renovável mais vulnerável, pelo que a sua exploração deve ser potencializada para garantir a preservação.",
  },
  {
    id: 116,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "Que subsetor da indústria extrativa registou o maior emprego direto em 2017, com 4998 trabalhadores?",
    options: [
      "Minerais metálicos",
      "Minerais industriais",
      "Águas minerais e de nascente",
      "Minerais para construção",
    ],
    correctIndex: 3,
    glossaryHint:
      "Emprego direto: número de trabalhadores diretamente ligados à atividade de cada subsetor.",
    geographerTip:
      "O subsetor com maior valor de produção não é o que mais emprega; compara as colunas do quadro.",
    explanation:
      "Os minerais para construção empregaram 4998 pessoas, mais do que os minerais metálicos (2747), as águas (2083) e os minerais industriais (713).",
  },
  {
    id: 117,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "Qual destes países não é referido como destino da crescente procura internacional de água engarrafada portuguesa?",
    options: [
      "Espanha",
      "Canadá",
      "Cabo Verde",
      "Japão",
    ],
    correctIndex: 3,
    glossaryHint:
      "Setor do engarrafamento: conjunto de unidades industriais que captam e engarrafam águas minerais e de nascente.",
    geographerTip:
      "Os destinos do manual incluem países vizinhos, de língua portuguesa e da América do Norte.",
    explanation:
      "O manual refere como principais destinos Espanha, Guiné-Bissau, EUA, Canadá e Cabo Verde, sem mencionar o Japão.",
  },
  {
    id: 118,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "O que predomina na Orla Ocidental a norte de Coimbra?",
    options: [
      "Serras calcárias de grande altitude",
      "Bacias sedimentares",
      "Maciços graníticos",
      "Relevos vulcânicos",
    ],
    correctIndex: 1,
    glossaryHint:
      "Orla Ocidental: unidade morfoestrutural que resulta da acumulação de sedimentos originados pela erosão do Maciço Hespérico.",
    geographerTip:
      "A Orla Ocidental é de origem sedimentar; para sul, o relevo torna-se mais alto e acidentado.",
    explanation:
      "A norte de Coimbra predominam as bacias sedimentares, enquanto para sul o relevo se eleva, com destaque para o Maciço Calcário Estremenho.",
  },
  {
    id: 119,
    prize: "",
    difficulty: "dificil",
    topic: "Litoral & ZEE",
    prompt: "A que distância do mar fica apenas uma área exígua do Nordeste de Portugal continental?",
    options: [
      "Mais de 50 km",
      "Mais de 100 km",
      "Mais de 200 km",
      "Mais de 300 km",
    ],
    correctIndex: 2,
    glossaryHint:
      "Litoral: faixa de terreno em contacto com o mar, de extensão variável, onde os ambientes marinho e terrestre se interpenetram.",
    geographerTip:
      "Portugal é um país estreito: só uma pequena área do interior mais afastado ultrapassa este valor.",
    explanation:
      "Apenas uma área exígua do Nordeste está a mais de 200 km do mar, e o país tem 1 km de costa por cada 100 km².",
  },
  {
    id: 120,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "Que rochas de origem vulcânica predominam nos Açores e na Madeira e têm pouca relevância na economia nacional?",
    options: [
      "Basalto e pedra-pomes",
      "Granito e xisto",
      "Mármore e calcário",
      "Areias e argilas",
    ],
    correctIndex: 0,
    glossaryHint:
      "Rochas de origem vulcânica: rochas formadas a partir do arrefecimento do magma que atinge a superfície.",
    geographerTip:
      "Descarta as rochas que o manual associa ao Maciço Hespérico e às orlas sedimentares do continente.",
    explanation:
      "Nos arquipélagos, de formação mais recente do que o continente, predominam o basalto e a pedra-pomes, com pouca relevância económica.",
  },

  // =========================================================
  // ORIGINAIS — CENÁRIOS PRÁTICOS (121 a 135)
  // =========================================================
  {
    id: 121,
    prize: "",
    difficulty: "facil",
    topic: "Litoral & ZEE",
    prompt: "Qual é o sentido predominante da deriva litoral na costa ocidental portuguesa?",
    options: ["Sul → Norte", "Este → Oeste", "Norte → Sul", "Oeste → Este"],
    correctIndex: 2,
    glossaryHint: "Deriva litoral: corrente costeira paralela à praia que transporta sedimentos (areias) ao longo do litoral.",
    geographerTip: "Pensa no vento dominante de verão em Portugal (a Nortada) e na ondulação do Atlântico Norte.",
    explanation: "Na costa ocidental portuguesa, a ondulação predominante de noroeste e a Nortada empurram os sedimentos de norte para sul."
  },
  {
    id: 122,
    prize: "",
    difficulty: "facil",
    topic: "Energia & Geologia",
    prompt: "Qual destas fontes de energia depende diretamente do calor interno da Terra?",
    options: ["Energia Eólica", "Energia Geotérmica", "Energia Solar Fotovoltaica", "Energia das Marés"],
    correctIndex: 1,
    glossaryHint: "Geotermia: aproveitamento da energia térmica proveniente do interior da crusta terrestre, muito comum em áreas vulcânicas.",
    geographerTip: "Em Portugal, o arquipélago dos Açores é o grande exemplo deste recurso.",
    explanation: "A energia geotérmica aproveita o calor armazenado nas rochas e fluidos do subsolo, sendo especialmente forte nos Açores."
  },
  {
    id: 123,
    prize: "",
    difficulty: "facil",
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
    id: 124,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Qual é o nome do processo em que a água da chuva penetra no solo e abastece os aquíferos?",
    options: ["Escoamento superficial", "Evaporação", "Infiltração", "Sublimação"],
    correctIndex: 2,
    glossaryHint: "Infiltração: passagem da água da superfície para as camadas subterrâneas através dos poros e fraturas das rochas.",
    geographerTip: "Solos arenosos ou com vegetação favorecem muito mais este processo do que o alcatrão das cidades.",
    explanation: "A infiltração permite recarregar os aquíferos subterrâneos e reduzir o risco de cheias urbanas ao diminuir o escoamento superficial."
  },
  {
    id: 125,
    prize: "",
    difficulty: "facil",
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
  {
    id: 126,
    prize: "",
    difficulty: "medio",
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
    id: 127,
    prize: "",
    difficulty: "medio",
    topic: "Litoral & ZEE",
    prompt: "Que fenómeno oceânico explica a elevada riqueza em sardinha e carapau ao largo da costa ocidental portuguesa no verão?",
    options: ["Galgamento oceânico", "Maré-viva", "Upwelling", "Eutrofização"],
    correctIndex: 2,
    glossaryHint: "Upwelling: afloramento de águas profundas, frias e ricas em nutrientes até à superfície, impulsionado pelo vento.",
    geographerTip: "A Nortada de verão empurra as águas quentes da superfície para o largo, fazendo subir água fria do fundo.",
    explanation: "O upwelling traz nutrientes do fundo oceânico para a superfície, estimulando o fitoplâncton e alimentando os cardumes."
  },
  {
    id: 128,
    prize: "",
    difficulty: "medio",
    topic: "Relevo & Hidrografia",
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
    id: 129,
    prize: "",
    difficulty: "medio",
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
    id: 130,
    prize: "",
    difficulty: "medio",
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
  {
    id: 131,
    prize: "",
    difficulty: "dificil",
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
    id: 132,
    prize: "",
    difficulty: "dificil",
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
    id: 133,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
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
    id: 134,
    prize: "",
    difficulty: "dificil",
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
    id: 135,
    prize: "",
    difficulty: "dificil",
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
  },

  // =========================================================
  // EXPANSÃO DO MANUAL — FÁCEIS (136 a 150)
  // =========================================================
  {
    id: 136,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Qual é o nome do processo de alteração física e química das rochas quando expostas aos agentes erosivos?",
    options: ["Tectónica", "Meteorização", "Infiltração", "Sublimação"],
    correctIndex: 1,
    glossaryHint: "Conjunto de processos físicos e químicos que alteram as características mineralógicas, estruturais e texturais das rochas.",
    geographerTip: "Faz parte do desgaste das rochas antes do transporte e da acumulação dos materiais.",
    explanation: "A meteorização altera as rochas física e quimicamente sob a ação da água, vento, temperatura ou seres vivos."
  },
  {
    id: 137,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Como se designam as linhas num mapa hipsométrico que unem pontos de igual altitude?",
    options: ["Isóbaras", "Isotérmicas", "Curvas de nível", "Meridianos"],
    correctIndex: 2,
    glossaryHint: "São a base geométrica usada para traçar as faixas de cor de um mapa de altitudes.",
    geographerTip: "Quanto mais próximas estão estas linhas, maior é o declive do terreno.",
    explanation: "As curvas de nível unem pontos com a mesma altitude e servem de base à elaboração dos mapas hipsométricos."
  },
  {
    id: 138,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Que cordilheira europeia separa geograficamente a Europa da Ásia?",
    options: ["Montes Urais", "Alpes Dináricos", "Cárpatos", "Apeninos"],
    correctIndex: 0,
    glossaryHint: "É uma cordilheira muito antiga, atravessada pelo Cazaquistão e pela Rússia.",
    geographerTip: "Situa-se na parte mais oriental do continente europeu.",
    explanation: "Os Montes Urais atravessam a Rússia e o Cazaquistão e formam a fronteira natural tradicional entre a Europa e a Ásia."
  },
  {
    id: 139,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Em que local desagua o rio Sado?",
    options: ["Vila Nova de Milfontes", "Setúbal", "Lisboa", "Figueira da Foz"],
    correctIndex: 1,
    glossaryHint: "O rio Sado nasce na serra da Vigia e tem 175 km de extensão.",
    geographerTip: "É um dos principais estuários da região de Lisboa e Vale do Tejo / Península de Setúbal.",
    explanation: "O rio Sado nasce na serra da Vigia e desagua no Atlântico junto a Setúbal."
  },
  {
    id: 140,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Que rio português tem a sua foz em Viana do Castelo?",
    options: ["Minho", "Cávado", "Ave", "Lima"],
    correctIndex: 3,
    glossaryHint: "Nasce no Monte Talariño e tem 108 km de extensão.",
    geographerTip: "Fica a sul de Caminha (onde desagua o Minho) e a norte de Esposende (Cávado).",
    explanation: "O rio Lima nasce no Monte Talariño e desagua no Atlântico em Viana do Castelo."
  },
  {
    id: 141,
    prize: "",
    difficulty: "facil",
    topic: "Relevo & Hidrografia",
    prompt: "Como se designa o lado ou vertente de uma montanha que está mais exposto aos raios solares?",
    options: ["Vertente soalheira", "Vertente umbria", "Interflúvio", "Fajã"],
    correctIndex: 0,
    glossaryHint: "O conceito oposto refere-se às vertentes menos expostas à radiação solar.",
    geographerTip: "A própria palavra lembra 'sol'.",
    explanation: "As vertentes soalheiras recebem maior exposição solar, ao contrário das vertentes umbrias."
  },
  {
    id: 142,
    prize: "",
    difficulty: "facil",
    topic: "Energia & Geologia",
    prompt: "O que significa classificar um recurso natural como renovável?",
    options: [
      "Que se esgota rapidamente com o uso",
      "Que a Natureza o repõe e não se esgota",
      "Que só existe em países tropicais",
      "Que é produzido apenas em laboratório"
    ],
    correctIndex: 1,
    glossaryHint: "O sol, o vento e o calor interno da Terra são exemplos deste tipo de recursos.",
    geographerTip: "Pensa na capacidade de regeneração natural num horizonte de tempo útil para o ser humano.",
    explanation: "Os recursos renováveis são repostos pela Natureza e não se esgotam com a sua utilização."
  },
  {
    id: 143,
    prize: "",
    difficulty: "facil",
    topic: "Energia & Geologia",
    prompt: "Qual é o nome do ramo da indústria dedicado à exploração de recursos em estado bruto diretamente da Natureza?",
    options: ["Indústria transformadora", "Indústria petroquímica", "Indústria extrativa", "Indústria alimentar"],
    correctIndex: 2,
    glossaryHint: "Inclui atividades realizadas em minas, pedreiras e pontos de captação de águas.",
    geographerTip: "O verbo 'extrair' dá a pista direta para o nome do setor.",
    explanation: "A indústria extrativa retira matérias-primas em estado bruto diretamente da Natureza, como minérios e rochas."
  },
  {
    id: 144,
    prize: "",
    difficulty: "facil",
    topic: "Energia & Geologia",
    prompt: "Que nome se dá ao depósito natural de grande concentração de minério cujo valor económico justifica a sua exploração?",
    options: ["Aglomerado", "Jazida", "Bacia", "Caldeira"],
    correctIndex: 1,
    glossaryHint: "Pode encontrar-se em afloramento à superfície ou no subsolo.",
    geographerTip: "É o termo técnico usado para referir locais ricos em minério, como Neves-Corvo.",
    explanation: "Uma jazida é uma concentração natural de minério com viabilidade económica de exploração."
  },
  {
    id: 145,
    prize: "",
    difficulty: "facil",
    topic: "Energia & Geologia",
    prompt: "Em que tipo de exploração são extraídos os mármores, granitos e agregados para construção?",
    options: ["Pedreiras", "Plataformas offshore", "Termas", "Centrais geotérmicas"],
    correctIndex: 0,
    glossaryHint: "Ao contrário dos minerais metálicos e industriais, as rochas para construção não são geralmente extraídas em minas subterrâneas profundas.",
    geographerTip: "É um local a céu aberto onde se cortam ou britam rochas.",
    explanation: "As rochas ornamentais e os agregados são extraídos em pedreiras, sobretudo para construção civil e obras públicas."
  },
  {
    id: 146,
    prize: "",
    difficulty: "facil",
    topic: "Energia & Geologia",
    prompt: "Que nome se dá à energia obtida pela transformação das fontes primárias, como a eletricidade e a gasolina?",
    options: ["Energia geotérmica", "Energia fóssil", "Energia primária", "Energia secundária"],
    correctIndex: 3,
    glossaryHint: "Resulta da conversão de fontes como o petróleo, o carvão, o vento ou a água.",
    geographerTip: "Se não vem diretamente da Natureza nessa forma, não é primária.",
    explanation: "A energia secundária é obtida através da transformação de fontes de energia primárias, como ocorre com a eletricidade e os combustíveis refinados."
  },
  {
    id: 147,
    prize: "",
    difficulty: "facil",
    topic: "Litoral & ZEE",
    prompt: "Como se designa a linha de contacto entre a terra e o mar ao nível atingido pela maré alta em período de calmia?",
    options: ["Plataforma de abrasão", "Linha de costa", "Talude continental", "Deriva litoral"],
    correctIndex: 1,
    glossaryHint: "Em Portugal continental, esta linha estende-se por 832 quilómetros.",
    geographerTip: "É a fronteira cartográfica entre o espaço emerso e o espaço submerso.",
    explanation: "A linha de costa marca o contacto entre a terra e o mar no nível da maré alta em calmia."
  },
  {
    id: 148,
    prize: "",
    difficulty: "facil",
    topic: "Litoral & ZEE",
    prompt: "O que é o fitoplâncton e o zooplâncton em conjunto?",
    options: ["Sedimentos arenosos", "Plâncton", "Rochas sedimentares", "Nódulos polimetálicos"],
    correctIndex: 1,
    glossaryHint: "São micro-organismos vegetais e animais que servem de base alimentar aos peixes.",
    geographerTip: "O seu desenvolvimento é favorecido pela luz solar na plataforma continental.",
    explanation: "O plâncton engloba o fitoplâncton (origem vegetal) e o zooplâncton (origem animal), base da cadeia alimentar marinha."
  },
  {
    id: 149,
    prize: "",
    difficulty: "facil",
    topic: "Litoral & ZEE",
    prompt: "Qual é o segmento turístico ligado à náutica de recreio, vela, surf e atividades em alto mar?",
    options: ["Turismo balnear", "Turismo termal", "Turismo náutico", "Turismo rural"],
    correctIndex: 2,
    glossaryHint: "É um segmento em emergência em Portugal que ajuda a reduzir a sazonalidade do turismo de sol e praia.",
    geographerTip: "Está diretamente associado a embarcações e desportos de água.",
    explanation: "O turismo náutico engloba atividades desportivas e de recreio no mar, complementando o turismo balnear."
  },
  {
    id: 150,
    prize: "",
    difficulty: "facil",
    topic: "Litoral & ZEE",
    prompt: "Qual destas medidas ajuda a combater a poluição marinha proveniente dos continentes?",
    options: [
      "Aumento da pesca de arrasto",
      "Construção de ETAR e redução de químicos agrícolas",
      "Construção de edifícios sobre as dunas",
      "Extração intensiva de areias na costa"
    ],
    correctIndex: 1,
    glossaryHint: "ETAR significa Estação de Tratamento de Águas Residuais.",
    geographerTip: "Tratar a água antes de chegar aos rios e ao mar evita a contaminação dos ecossistemas costeiros.",
    explanation: "A construção de ETAR e a redução de produtos químicos na agricultura são medidas diretas para travar a poluição marinha."
  },

  // =========================================================
  // EXPANSÃO DO MANUAL — MÉDIAS (151 a 165)
  // =========================================================
  {
    id: 151,
    prize: "",
    difficulty: "medio",
    topic: "Relevo & Hidrografia",
    prompt: "Que tipo de movimento tectónico dá origem a enrugamentos na crosta terrestre?",
    options: ["Tectónica fraturante", "Tectónica dúctil", "Abrasão marinha", "Erosão cársica"],
    correctIndex: 1,
    glossaryHint: "Quando as rochas se comportam de modo plástico, dobram-se em vez de partir.",
    geographerTip: "É o oposto da tectónica fraturante, que origina falhas.",
    explanation: "A tectónica dúctil deforma as rochas de forma plástica, criando enrugamentos."
  },
  {
    id: 152,
    prize: "",
    difficulty: "medio",
    topic: "Relevo & Hidrografia",
    prompt: "Qual é o ponto mais alto dos Pirenéus, cordilheira que separa a Espanha da França?",
    options: ["Pico de Aneto", "Monte Branco", "Monte Gerlachov", "Monte Maja e Jezercit"],
    correctIndex: 0,
    glossaryHint: "Atinge os 3404 metros de altitude.",
    geographerTip: "Descarta o Monte Branco (Alpes) e o Gerlachov (Cárpatos).",
    explanation: "O Pico de Aneto, com 3404 m, é o ponto culminante da cordilheira dos Pirenéus."
  },
  {
    id: 153,
    prize: "",
    difficulty: "medio",
    topic: "Relevo & Hidrografia",
    prompt: "Onde nasce o rio Reno, que percorre 1233 km até ao mar do Norte?",
    options: ["Maciço da Boémia", "Floresta Negra", "Alpes Suíços", "Planalto de Valdai"],
    correctIndex: 2,
    glossaryHint: "Atravessa a Suíça, Áustria, Liechtenstein, Alemanha, França e Países Baixos.",
    geographerTip: "Nasce numa grande cordilheira do centro-sul europeu.",
    explanation: "O rio Reno nasce nos Alpes Suíços e desagua no mar do Norte."
  },
  {
    id: 154,
    prize: "",
    difficulty: "medio",
    topic: "Relevo & Hidrografia",
    prompt: "Qual é o rio luso-espanhol que nasce na serra da Meira e desagua em Caminha?",
    options: ["Minho", "Lima", "Cávado", "Ave"],
    correctIndex: 0,
    glossaryHint: "Tem 340 km de extensão e serve de fronteira natural no extremo norte de Portugal.",
    geographerTip: "É o rio mais a norte de Portugal continental.",
    explanation: "O rio Minho nasce na serra da Meira (Espanha) e desagua em Caminha."
  },
  {
    id: 155,
    prize: "",
    difficulty: "medio",
    topic: "Relevo & Hidrografia",
    prompt: "Que conjunto de formas de relevo é típico das regiões calcárias devido à erosão cársica?",
    options: [
      "Bolas graníticas e inselbergs",
      "Poljes, campos de lapiás, algares e dolinas",
      "Cones vulcânicos e fajãs",
      "Peneplanícies e vales abertos"
    ],
    correctIndex: 1,
    glossaryHint: "A água infiltra-se e dissolve o calcário ao longo de fraturas.",
    geographerTip: "Em Portugal encontram-se sobretudo nas serras de Aire e Candeeiros.",
    explanation: "A erosão cársica em rochas calcárias permeáveis origina dolinas, uvalas, poljes, lapiás e algares."
  },
  {
    id: 156,
    prize: "",
    difficulty: "medio",
    topic: "Relevo & Hidrografia",
    prompt: "Além da serra da Estrela, que outras serras portuguesas integram a Cordilheira Central?",
    options: [
      "Gerês, Larouco e Alvão",
      "Monchique e Caldeirão",
      "Açor, Lousã e Gardunha",
      "Sintra e Arrábida"
    ],
    correctIndex: 2,
    glossaryHint: "Estende-se com orientação NE-SO dividindo as mesetas setentrional e meridional.",
    geographerTip: "Procura as serras da região Centro alinhadas com a serra da Estrela.",
    explanation: "Em Portugal, a Cordilheira Central engloba as serras da Estrela, Açor, Lousã, Gardunha, Muradal e Alvelos."
  },
  {
    id: 157,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Como se chamam as zonas de libertação de vapor de água e gases a elevadas temperaturas através das fendas dos aparelhos vulcânicos?",
    options: ["Fumarolas", "Dolinas", "Fajãs", "Tômbolos"],
    correctIndex: 0,
    glossaryHint: "São uma manifestação de vulcanismo secundário muito comum nas Furnas, em São Miguel.",
    geographerTip: "O nome lembra 'fumo' ou vapor a sair do solo.",
    explanation: "As fumarolas libertam vapor de água e gases quentes a partir das fendas vulcânicas."
  },
  {
    id: 158,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Que tipo de rochas compõe principalmente as Bacias Sedimentares do Tejo e do Sado?",
    options: [
      "Granito e xisto",
      "Basalto e pedra-pomes",
      "Areias, argilas e calcários",
      "Mármore e quartzito"
    ],
    correctIndex: 2,
    glossaryHint: "São rochas sedimentares de origem fluvial e marinha.",
    geographerTip: "É a unidade morfoestrutural mais recente de Portugal continental.",
    explanation: "As bacias do Tejo e do Sado apresentam extensas planícies formadas por areias, argilas e calcários."
  },
  {
    id: 159,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Como se transporta o gás natural vindo do Norte de África (como da Argélia) para Portugal?",
    options: [
      "Apenas por camião-cisterna",
      "Por gasodutos via Espanha",
      "Por comboios de alta velocidade",
      "Através da rede elétrica nacional"
    ],
    correctIndex: 1,
    glossaryHint: "Existe também a importação por via marítima (GNL) através do terminal de Sines.",
    geographerTip: "Pensa nas grandes condutas tubulares terrestres que ligam o Norte de África à Península Ibérica.",
    explanation: "Grande parte do gás natural do Norte de África chega a Portugal através de gasodutos que passam por Espanha."
  },
  {
    id: 160,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Em que consiste o consumo não energético do petróleo?",
    options: [
      "Queima em centrais térmicas para eletricidade",
      "Combustível para automóveis e aviões",
      "Uso como matéria-prima na petroquímica (plásticos, tintas, medicamentos)",
      "Produção de energia geotérmica"
    ],
    correctIndex: 2,
    glossaryHint: "A indústria petroquímica transforma hidrocarbonetos em bens materiais do dia a dia.",
    geographerTip: "Quando o petróleo não é queimado para gerar calor ou movimento, entra como ingrediente industrial.",
    explanation: "O consumo não energético utiliza o petróleo como matéria-prima para produzir plásticos, borrachas, fertilizantes, cosméticos e medicamentos."
  },
  {
    id: 161,
    prize: "",
    difficulty: "medio",
    topic: "Energia & Geologia",
    prompt: "Qual é uma das principais desvantagens ambientais da energia geotérmica apontada no manual?",
    options: [
      "Emissão elevada de CO₂ igual ao carvão",
      "Libertação de sulfureto de hidrogénio e poluição térmica dos aquíferos",
      "Só funcionar em meses de verão",
      "Ocupar centenas de quilómetros quadrados por central"
    ],
    correctIndex: 1,
    glossaryHint: "Apesar de ser limpa e contínua, apresenta custos de construção elevados e impossibilidade de transporte à distância.",
    geographerTip: "O problema está ligado aos gases do subsolo e ao aquecimento da água.",
    explanation: "A geotermia pode libertar sulfureto de hidrogénio prejudicial à saúde e provocar poluição térmica nos aquíferos e na paisagem."
  },
  {
    id: 162,
    prize: "",
    difficulty: "medio",
    topic: "Litoral & ZEE",
    prompt: "Que fator explica a elevada concentração de pescado na plataforma continental em comparação com a planície abissal?",
    options: [
      "Maior profundidade e menor luz solar",
      "Maior salinidade e águas paradas",
      "Reduzida profundidade, mais luz, maior oxigenação e plâncton dos rios",
      "Ausência total de correntes marinhas"
    ],
    correctIndex: 2,
    glossaryHint: "A luz solar é essencial para o fitoplâncton realizar a fotossíntese.",
    geographerTip: "A plataforma recebe diretamente água doce e nutrientes vindos da foz dos rios.",
    explanation: "A menor profundidade permite a entrada de luz solar, maior oxigenação e abundância de plâncton, sustentando a biodiversidade piscícola."
  },
  {
    id: 163,
    prize: "",
    difficulty: "medio",
    topic: "Litoral & ZEE",
    prompt: "Como atuam os canhões submarinos, como o da Nazaré, na dinâmica costeira?",
    options: [
      "São vales submarinos profundos que ligam a plataforma à planície abissal",
      "São ilhas arenosas formadas junto aos estuários",
      "São cordões dunares fixados por vegetação",
      "São barreiras artificiais construídas para travar a deriva"
    ],
    correctIndex: 0,
    glossaryHint: "O canhão da Nazaré tem mais de 170 km e mais de 5000 m de profundidade.",
    geographerTip: "Este relevo amplifica a energia das ondas que chegam à costa.",
    explanation: "O canhão da Nazaré é o maior vale submarino da Europa, estendendo-se até à planície abissal e originando as famosas ondas gigantes."
  },
  {
    id: 164,
    prize: "",
    difficulty: "medio",
    topic: "Litoral & ZEE",
    prompt: "Que impacto positivo traz o alargamento da plataforma continental para a investigação e indústria farmacêutica?",
    options: [
      "Aumento da pesca de arrasto",
      "Desenvolvimento da biotecnologia marinha",
      "Redução da extensão da ZEE",
      "Fim da erosão costeira no Algarve"
    ],
    correctIndex: 1,
    glossaryHint: "Os fundos marinhos profundos albergam organismos únicos com aplicações medicinais e cosméticas.",
    geographerTip: "Procura a área científica ligada aos recursos biológicos marinhos.",
    explanation: "A biotecnologia marinha aproveita compostos de espécies marinhas para criar novos produtos nas indústrias farmacêutica e cosmética."
  },
  {
    id: 165,
    prize: "",
    difficulty: "medio",
    topic: "Litoral & ZEE",
    prompt: "Que tipo de atividades ilícitas podem aumentar se não existir fiscalização eficaz numa ZEE tão extensa como a portuguesa?",
    options: [
      "Apenas surf e vela recreativa",
      "Pesca ilegal, poluição marítima, narcotráfico e tráfico de armamento",
      "Erosão cársica e deslizamentos em serras",
      "Apenas exploração de águas termais"
    ],
    correctIndex: 1,
    glossaryHint: "Gerir e controlar milhões de quilómetros quadrados de oceano exige meios navais e aéreos modernos.",
    geographerTip: "A falta de vigilância favorece tanto crimes ambientais como redes de tráfico internacional.",
    explanation: "Sem controlo eficaz na ZEE, aumentam a sobrepesca, a pesca ilegal, a poluição e o tráfico de droga, armas ou imigração clandestina."
  },

  // =========================================================
  // EXPANSÃO DO MANUAL — DIFÍCEIS (166 a 180)
  // =========================================================
  {
    id: 166,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "Qual é a altitude máxima do Sistema Ibérico, segundo o quadro dos sistemas montanhosos da Península Ibérica?",
    options: ["Moncayo (2313 m)", "Mulhacén (3478 m)", "Pico Almanzor (2592 m)", "Teide (3718 m)"],
    correctIndex: 0,
    glossaryHint: "Não confundas com a Cordilheira Bética (Mulhacén) nem com a Cordilheira Central (Almanzor).",
    geographerTip: "É o menor dos seis pontos culminantes apresentados no quadro ibérico.",
    explanation: "O Moncayo, com 2313 metros, é o ponto mais alto do Sistema Ibérico."
  },
  {
    id: 167,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "Qual é a extensão exata do rio Tejo e em que serra tem a sua nascente?",
    options: [
      "897 km; Serra de Urbión",
      "1007 km; Serra de Albarracín",
      "742 km; Lagunas de Ruidera",
      "930 km; Fontibre"
    ],
    correctIndex: 1,
    glossaryHint: "É o rio mais extenso da Península Ibérica.",
    geographerTip: "A serra de Urbión é a nascente do Douro, e as Lagunas de Ruidera são a nascente do Guadiana.",
    explanation: "O rio Tejo nasce na serra de Albarracín (Sistema Ibérico) e percorre 1007 km até Lisboa."
  },
  {
    id: 168,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "Que rio europeu nasce no Planalto de Valdai (Rússia) e desagua no mar Negro após percorrer 2201 km?",
    options: ["Volga", "Ural", "Dniepre", "Dniestre"],
    correctIndex: 2,
    glossaryHint: "O Volga também nasce em Valdai, mas desagua no mar Cáspio.",
    geographerTip: "Atravessa a Rússia, a Bielorrússia e a Ucrânia.",
    explanation: "O Dniepre nasce no Planalto de Valdai e desagua no mar Negro, com 2201 km de extensão."
  },
  {
    id: 169,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "Que serras residuais emergem na parte portuguesa da meseta meridional, além de São Mamede?",
    options: [
      "Gerês, Alvão e Marão",
      "Aire, Candeeiros e Montejunto",
      "Ossa, Ficalho e Alcaria Ruiva",
      "Estrela, Açor e Lousã"
    ],
    correctIndex: 2,
    glossaryHint: "Situa-se a sul da Cordilheira Central, rumo à peneplanície alentejana.",
    geographerTip: "Descarta as serras calcárias do litoral e as serras da Cordilheira Central.",
    explanation: "Na meseta meridional portuguesa destacam-se os relevos residuais de São Mamede, Ossa, Ficalho e Alcaria Ruiva."
  },
  {
    id: 170,
    prize: "",
    difficulty: "dificil",
    topic: "Relevo & Hidrografia",
    prompt: "Qual é a altitude do Pico da Vara, na ilha de São Miguel, e do Pico da Esperança, em São Jorge?",
    options: [
      "1105 m e 1053 m",
      "1861 m e 1818 m",
      "2351 m e 1021 m",
      "1640 m e 1063 m"
    ],
    correctIndex: 0,
    glossaryHint: "O Pico da Vara é o ponto mais alto da ilha de São Miguel.",
    geographerTip: "1861 m pertence ao Pico Ruivo (Madeira) e 2351 m ao Vulcão do Pico.",
    explanation: "O Pico da Vara atinge 1105 m e o Pico da Esperança 1053 m, segundo o mapa hipsométrico dos Açores."
  },
  {
    id: 171,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "Qual das centrais geotérmicas açorianas entrou em funcionamento mais recentemente (2017) e com que potência?",
    options: [
      "Ribeira Grande (15,8 MW)",
      "Pico Vermelho (13 MW)",
      "Pico Alto (4,5 MW)",
      "Furnas (8,2 MW)"
    ],
    correctIndex: 2,
    glossaryHint: "Está localizada na ilha Terceira.",
    geographerTip: "A de Ribeira Grande abriu em 1994 e a do Pico Vermelho em 2006.",
    explanation: "A central do Pico Alto, na ilha Terceira, iniciou funcionamento em 2017 com 4,5 MW de potência instalada."
  },
  {
    id: 172,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "Porque se diz que o saldo comercial da indústria extrativa portuguesa em 2018 foi positivo em 482 milhões de euros?",
    options: [
      "Porque as entradas (CIF) superaram as saídas (FOB)",
      "Porque as saídas (1019 M€) superaram as entradas (537 M€)",
      "Porque Portugal deixou de importar cobre e granito",
      "Porque os preços da hulha duplicaram"
    ],
    correctIndex: 1,
    glossaryHint: "Saldo = Saídas (FOB) − Entradas (CIF).",
    geographerTip: "Subtraindo 537 a 1019 obténs exatamente 482.",
    explanation: "As exportações (1019 milhões €) superaram as importações (537 milhões €), gerando um saldo positivo de 482 milhões €."
  },
  {
    id: 173,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "Na classificação por escala territorial do manual, em que escala se enquadram o caulino de Barcelos e o quartzo de Guarda e Viseu?",
    options: ["Escala global", "Escala nacional", "Escala regional", "Escala local"],
    correctIndex: 2,
    glossaryHint: "Contribuem para a identidade territorial, coesão social, emprego e travão do despovoamento no interior.",
    geographerTip: "A escala nacional refere-se à Faixa Piritosa e ao Anticlinal de Estremoz; a local a granitos de Bruçó ou areias de Rio Maior.",
    explanation: "O caulino de Barcelos e o quartzo/feldspato de Guarda e Viseu pertencem à escala regional."
  },
  {
    id: 174,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "Que problema estrutural da indústria extrativa leva à exportação de minério em bruto com baixo valor acrescentado?",
    options: [
      "Excesso de investimento tecnológico",
      "Fraca ligação entre a indústria extrativa e a transformadora a jusante",
      "Mão de obra excessivamente jovem",
      "Ausência total de jazidas no Maciço Hespérico"
    ],
    correctIndex: 1,
    glossaryHint: "Desenvolver a indústria transformadora permite incorporar valor antes de exportar.",
    geographerTip: "Quando não se transforma o recurso no país, perde-se riqueza económica.",
    explanation: "A fraca articulação com a indústria transformadora faz com que os recursos saiam em bruto, reduzindo a rentabilidade e a competitividade."
  },
  {
    id: 175,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "Qual é a diferença de receitas geradas por aquista entre São Pedro do Sul e Caldas de Monchique em 2018?",
    options: [
      "Monchique teve mais aquistas mas muito menos receita total (313 mil € vs. 4,1 milhões €)",
      "São Pedro do Sul teve menos aquistas e menos receita",
      "Ambas tiveram receitas idênticas acima de 4 milhões €",
      "Luso ultrapassou ambas em número de inscrições"
    ],
    correctIndex: 0,
    glossaryHint: "Monchique registou 20 737 inscrições e São Pedro do Sul 16 302.",
    geographerTip: "Repara no contraste enorme entre número de utentes e valor económico faturado.",
    explanation: "Em 2018, Caldas de Monchique liderou em número de inscrições (20 737), mas São Pedro do Sul gerou mais de 4,1 milhões € face a 313 mil € em Monchique."
  },
  {
    id: 176,
    prize: "",
    difficulty: "dificil",
    topic: "Energia & Geologia",
    prompt: "Segundo o manual, que área marítima portuguesa tem sido alvo de prospeção petrolífera e de gás natural desde 2006?",
    options: [
      "Bacia do Douro e do Minho",
      "Bacias Lusitânica, de Peniche, do Alentejo e do Algarve",
      "Apenas a lagoa das Sete Cidades",
      "Ribeira do Mira e estuário do Lima"
    ],
    correctIndex: 1,
    glossaryHint: "São bacias sedimentares costeiras e offshore concessionadas a várias empresas.",
    geographerTip: "Abrangem o litoral desde Aveiro/Figueira da Foz até ao Algarve.",
    explanation: "As prospeções concentraram-se nas bacias Lusitânica, de Peniche, do Alentejo e do Algarve, sem viabilidade económica confirmada."
  },
  {
    id: 177,
    prize: "",
    difficulty: "dificil",
    topic: "Litoral & ZEE",
    prompt: "Que recursos minerais do fundo marinho da ZEE portuguesa estão associados às crostas de ferro e manganês?",
    options: [
      "Cobalto, telúrio e terras raras",
      "Apenas metano",
      "Sal-gema e caulino",
      "Antracite e lenhite"
    ],
    correctIndex: 0,
    glossaryHint: "São minerais estratégicos usados em alta tecnologia.",
    geographerTip: "O metano está associado aos vulcões de lama; ouro e prata aos sulfuretos polimetálicos.",
    explanation: "As crostas de ferro e manganês nos fundos marinhos contêm cobalto, telúrio e terras raras."
  },
  {
    id: 178,
    prize: "",
    difficulty: "dificil",
    topic: "Litoral & ZEE",
    prompt: "Qual é a diferença de temperatura das águas profundas que sobem no fenómeno de upwelling face às águas superficiais afastadas pela nortada?",
    options: [
      "São cerca de 10 °C a 15 °C mais quentes",
      "São cerca de 2 °C a 3 °C mais frias",
      "Têm exatamente a mesma temperatura",
      "São sempre inferiores a 0 °C"
    ],
    correctIndex: 1,
    glossaryHint: "O upwelling é acionado por ventos paralelos à costa (nortada).",
    geographerTip: "É uma descida térmica moderada, mas suficiente para enriquecer a água em nutrientes.",
    explanation: "No upwelling, as águas profundas que ascendem por compensação são cerca de 2 °C a 3 °C mais frias e ricas em nutrientes."
  },
  {
    id: 179,
    prize: "",
    difficulty: "dificil",
    topic: "Litoral & ZEE",
    prompt: "Que acidente litoral da costa continental está associado à formação de areias em torno de uma antiga ilha ligada ao continente?",
    options: ["Haff-delta de Aveiro", "Tômbolo de Peniche", "Lido de Faro", "Estuário do Tejo"],
    correctIndex: 1,
    glossaryHint: "É uma saliência rochosa ligada ao continente por um istmo arenoso.",
    geographerTip: "Localiza-se no litoral oeste, a sul da lagoa de Óbidos.",
    explanation: "O tômbolo de Peniche é um acidente litoral que resulta da acumulação de areia ligando uma antiga ilha ao continente."
  },
  {
    id: 180,
    prize: "",
    difficulty: "dificil",
    topic: "Litoral & ZEE",
    prompt: "Em que se baseia a definição de 'desenvolvimento sustentável' na exploração do litoral e do subsolo marinho segundo o manual?",
    options: [
      "Maximizar a extração de areias e pesca de arrasto no curto prazo",
      "Conciliar a exploração económica dos recursos com a preservação ambiental, fiscalização da ZEE e viabilidade para as gerações futuras",
      "Proibir totalmente o turismo balnear e náutico em todo o país",
      "Abandonar a investigação científica nos fundos oceânicos"
    ],
    correctIndex: 1,
    glossaryHint: "Envolve o cumprimento de quotas, ETAR, POC e fiscalização moderna.",
    geographerTip: "Procura a opção equilibrada que integra economia, ambiente e ordenamento.",
    explanation: "O desenvolvimento sustentável exige equilibrar potencialidades económicas, proteção dos ecossistemas, ordenamento da orla costeira e controlo da ZEE."
  },
];
