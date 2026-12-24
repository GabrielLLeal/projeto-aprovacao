import { libraryReadings } from "./library.ts";

// Leituras de fontes públicas e acadêmicas. O site guarda apenas o link:
// o PDF continua hospedado pela instituição que o publicou.
export type Reading = {
  title: string;
  source: string;
  url: string;
  pages: string;
  note: string;
};

const ufes = "https://educapes.capes.gov.br/bitstream/capes/733977/2/Introdu%c3%a7%c3%a3o%20ao%20estudo%20dos%20movimentos%20-%20Uma%20abordagem%20a%20partir%20de%20atividades%20pr%c3%a1ticas.pdf";
const ufu = "https://educapes.capes.gov.br/bitstream/capes/1131327/2/Produto_de_Mestrado___Thiago_Oliveira_Paim_Lemes.pdf";
const caderno = "https://fep.if.usp.br/~profis/arquivo/docs_curriculares/SP/Cadernos%20SEESP/Fisica/Fisica%20Aluno/FISICA_CAA_1s_Vol1_2010reduzido.pdf";

const inepRedacao = "https://download.inep.gov.br/publicacoes/institucionais/avaliacoes_e_exames_da_educacao_basica/cartilha_enem_2026.pdf";
const filosofiaSp = "https://fep.if.usp.br/~profis/arquivo/docs_curriculares/SP/Cadernos%20SEESP/Filosofia/Caderno%20do%20Aluno/caderno-de-filosofia-1c2ba-ano-volume-";

const sourceInep = "Inep · A Redação do Enem 2026, Cartilha do(a) Participante";
const sourceFilosofiaSp = "Caderno do Aluno SEE-SP, Filosofia · acervo do IF-USP";
const sourceUfes ="eduCAPES · Mestrado em Ensino de Física (UFES)";
const sourceUfu = "eduCAPES · PROFMAT (UFU)";
const sourceCaderno = "Caderno do Aluno SEE-SP · acervo do IF-USP";

// Matemática: cadernos e apostilas de universidades públicas.
const matematica = {
  ufsmFuncoes: ["UFSM · Caderno didático, Conjuntos e funções", "https://educapes.capes.gov.br/bitstream/capes/705089/2/1%20SI%20Funcoes.pdf"],
  ufsmProgressoes: ["UFSM · Caderno didático, Progressões", "https://educapes.capes.gov.br/bitstream/capes/705091/2/3%20SI%20Progressao%20aritmetica%20e%20geometrica.pdf"],
  ufsmEstatistica: ["UFSM · Caderno didático, Estatística", "https://educapes.capes.gov.br/bitstream/capes/705092/2/4%20SI%20Estati%cc%81stica.pdf"],
  ufsmCombinatoria: ["UFSM · Caderno didático, Análise combinatória", "https://educapes.capes.gov.br/bitstream/capes/705095/2/5%20SII%20Analise%20Combinatoria.pdf"],
  ufsmGeometria: ["UFSM · Caderno didático, Geometria espacial", "https://educapes.capes.gov.br/bitstream/capes/705096/2/1%20SIII%20Geometria%20Espacial.pdf"],
  ufscBasica: ["UFSC · Matemática Básica (PNAP)", "https://educapes.capes.gov.br/bitstream/capes/145345/1/PNAP%20-%20Bacharelado%20-%20Matematica%20Basica.pdf"],
  ufscInverno: ["UFSC · Curso de Inverno de Matemática Básica", "https://cursosdeferias.paginas.ufsc.br/files/2017/07/Apostila-MTMB-Inverno-PPGFSC.pdf"],
  udesc: ["UDESC · Curso de Matemática Básica", "https://www.udesc.br/arquivos/ceplan/id_cpmenu/463/Apostila_Completa_2020_1580229206128_463.pdf"],
  ifsc: ["IFSC · Matemática Aplicada", "https://educapes.capes.gov.br/bitstream/capes/206372/2/CST%20GP%20-%20Matem%C3%A1tica%20aplicada%20-%20MIOLO.pdf"],
  ufpa: ["UFPA · Análise Combinatória e Probabilidade", "https://educapes.capes.gov.br/bitstream/capes/206367/2/Livro_analise_combinatoria.pdf"],
  uepa: ["UEPA · Estatística", "https://educapes.capes.gov.br/bitstream/capes/747881/1/Livro%20Estat%C3%ADstica%20-%20UEPA.pdf"]
} as const;
const mat = (book: keyof typeof matematica, from: number, to: number, title: string, note: string): Reading => ({
  title, note, source: matematica[book][0],
  url: matematica[book][1] + "#page=" + from,
  pages: "p. " + from + " a " + to + " do PDF"
});

const firstReadings: Record<string, Reading[]> = {
  "Física-2": [
    {
      title: "Introdução ao estudo dos movimentos: referencial, posição e velocidade média",
      source: sourceUfes, url: ufes + "#page=17", pages: "p. 17 a 30 do PDF",
      note: "Explicação passo a passo com exemplos resolvidos e lista de exercícios, incluindo questões do ENEM."
    },
    {
      title: "Física 1ª série, volume 1: velocidade na estrada e na cidade",
      source: sourceCaderno, url: caderno + "#page=6", pages: "p. 6 a 16 do PDF",
      note: "Velocidade média e instantânea a partir de placas, radares e lombadas eletrônicas."
    }
  ],
  "Física-3": [
    {
      title: "Atividade 2: Movimento uniforme",
      source: sourceUfu, url: ufu + "#page=9", pages: "p. 9 a 12 do PDF",
      note: "Função horária s = s₀ + v·t ligada à função do 1º grau, com tabelas e gráficos. O texto é dirigido ao professor: leia a revisão e resolva as situações-problema."
    },
    {
      title: "Leitura: a estimativa da velocidade de um veículo",
      source: sourceCaderno, url: caderno + "#page=9", pages: "p. 9 a 15 do PDF",
      note: "Velocidade constante, velocidade média e conversão entre km/h e m/s em situações do trânsito."
    }
  ],
  "Física-4": [
    {
      title: "Conceito de aceleração",
      source: sourceUfes, url: ufes + "#page=31", pages: "p. 31 a 34 do PDF",
      note: "Aceleração escalar com exercícios resolvidos e questões do ENEM sobre a prova de 100 m rasos."
    },
    {
      title: "Atividade 4: Movimento uniformemente variado",
      source: sourceUfu, url: ufu + "#page=16", pages: "p. 16 a 19 do PDF",
      note: "Função horária do espaço como função do 2º grau, velocidade em função do tempo e leitura de gráficos."
    }
  ],
  "Física-5": [
    {
      title: "Atividades 7 e 8: lançamento vertical e queda livre",
      source: sourceUfu, url: ufu + "#page=28", pages: "p. 28 a 35 do PDF",
      note: "Lançamento vertical com o simulador PhET e uma prática de queda livre com tabela de medidas."
    }
  ],
  "Redação-1": [
    {
      title: "Competência II: tema, tipo dissertativo-argumentativo e repertório",
      source: sourceInep, url: inepRedacao + "#page=16", pages: "p. 16 a 29 do PDF",
      note: "Texto oficial de quem corrige a prova: o que é o texto dissertativo-argumentativo, como defender um ponto de vista e o que tira pontos."
    },
    {
      title: "Redações nota máxima comentadas",
      source: sourceInep, url: inepRedacao + "#page=43", pages: "p. 43 a 77 do PDF",
      note: "Redações do Enem 2025 com comentário dos corretores. Observe introdução, desenvolvimento e conclusão em cada uma."
    }
  ],
  "Filosofia-1": [
    {
      title: "Filosofia 1ª série, volume 3: o Estado (Platão, Hobbes e a soberania)",
      source: sourceFilosofiaSp, url: filosofiaSp + "3.pdf#page=3", pages: "p. 3 a 12 do PDF",
      note: "O que é o Estado, a guerra de todos contra todos e o poder soberano em Hobbes, com trechos originais e perguntas."
    },
    {
      title: "Filosofia 1ª série, volume 4: democracia, direitos humanos e participação política",
      source: sourceFilosofiaSp, url: filosofiaSp + "4.pdf#page=12", pages: "p. 12 a 32 do PDF",
      note: "Democracia e justiça social, direitos humanos e participação política: os temas de cidadania que mais caem no ENEM."
    }
  ],
  "Matemática-1": [
    mat("udesc", 2, 5, "Números e operações",
      "Conjuntos numéricos, regra de sinais, contas e potências, direto ao ponto."),
    mat("udesc", 14, 19, "Exercícios: expressões numéricas",
      "Lista para praticar a ordem das contas, sinais, potências e raízes.")
  ],
  "Matemática-2": [
    mat("udesc", 11, 13, "Operações com frações",
      "Soma, subtração, multiplicação, divisão e MMC, com exercícios resolvidos."),
    mat("ufscBasica", 63, 72, "Frações explicadas com calma",
      "O que é fração, como ler, simplificar e fazer contas, com exemplos."),
    mat("ufsmFuncoes", 15, 16, "Conjuntos numéricos",
      "Naturais, inteiros, racionais, irracionais e reais.")
  ],
  "Matemática-3": [
    mat("ufscBasica", 79, 92, "Razão, proporção e regra de três",
      "A explicação completa, com exemplos resolvidos de regra de três."),
    mat("ifsc", 15, 19, "Resumo: razão, proporção e regra de três",
      "Uma segunda explicação, mais curta.")
  ],
  "Matemática-4": [
    mat("ufscBasica", 93, 99, "Porcentagem",
      "O que é porcentagem e como calcular aumentos e descontos, com exemplos resolvidos."),
    mat("ifsc", 19, 22, "Resumo: porcentagem",
      "Uma segunda explicação, mais curta, com exemplos.")
  ],
  "Matemática-5": [
    mat("ufscBasica", 109, 122, "Potenciação e radiciação",
      "As propriedades das potências e das raízes, uma por uma, com exemplos."),
    mat("udesc", 4, 10, "Resumo: potências, raízes e racionalização",
      "As regras reunidas, com exercícios resolvidos.")
  ],
  "Matemática-6": [
    mat("udesc", 39, 40, "Equação do 1º grau",
      "O que é uma equação e como resolver, com exercícios resolvidos."),
    mat("ufscInverno", 13, 14, "Equações do 1º grau passo a passo",
      "Como isolar a incógnita fazendo a mesma conta dos dois lados.")
  ],
  "Matemática-7": [
    mat("udesc", 41, 44, "Equação do 2º grau",
      "Equações completas e incompletas, Bhaskara e a relação entre coeficientes e raízes."),
    mat("ufscInverno", 24, 26, "Sistemas de equações",
      "Os métodos para resolver sistemas, como o da substituição.")
  ],
  "Matemática-8": [
    mat("ufsmFuncoes", 35, 55, "Função do 1º grau",
      "Gráfico, raiz, sinal e inequações, com questões de vestibular."),
    mat("ufsmFuncoes", 56, 68, "Função do 2º grau",
      "Raízes, parábola e vértice, com exercícios. O gabarito está no fim do PDF."),
    mat("ufsmFuncoes", 23, 24, "Para revisar: plano cartesiano",
      "Como marcar pontos e ler o plano.")
  ],
  "Matemática-9": [
    mat("ufsmGeometria", 7, 31, "Tales, triângulos e quadriláteros",
      "Semelhança, relações no triângulo retângulo e áreas, com exercícios."),
    mat("ufsmGeometria", 32, 41, "Circunferência e círculo",
      "Comprimento, área e setor circular, com exercícios.")
  ],
  "Matemática-10": [
    mat("ufsmGeometria", 50, 66, "Prismas, paralelepípedos e pirâmides",
      "Áreas e volumes, com exercícios."),
    mat("ufsmGeometria", 67, 88, "Cilindro, cone e esfera",
      "Áreas e volumes, com questões de vestibular. O gabarito vem logo depois.")
  ],
  "Matemática-11": [
    mat("udesc", 52, 58, "Trigonometria: do triângulo ao ciclo",
      "Seno, cosseno e tangente, ciclo trigonométrico, radianos e exercícios."),
    mat("ufscInverno", 57, 64, "Aprofundamento: razões e identidades",
      "Mais detalhado, com demonstrações e problemas. Leia depois do primeiro.")
  ],
  "Matemática-12": [
    mat("ufsmProgressoes", 5, 19, "Progressão aritmética",
      "Termo geral, propriedades e soma, com exercícios e gabarito."),
    mat("ufsmProgressoes", 20, 36, "Progressão geométrica",
      "Termo geral, soma finita e infinita, com questões de vestibular."),
    mat("ifsc", 25, 31, "Juros simples",
      "Fórmula e problemas resolvidos."),
    mat("ifsc", 33, 38, "Juros compostos",
      "Como os juros crescem sobre juros, com exemplos.")
  ],
  "Matemática-13": [
    mat("ufsmCombinatoria", 5, 29, "Contagem, arranjos, combinações e permutações",
      "Do princípio fundamental da contagem aos exercícios de vestibular."),
    mat("ufpa", 123, 130, "Probabilidade: experimento e espaço amostral",
      "As ideias que vêm antes da conta de probabilidade."),
    mat("ufpa", 134, 145, "Probabilidade",
      "Como calcular, regra da adição e evento complementar. É um livro de graduação, mais formal.")
  ],
  "Matemática-14": [
    mat("ufsmEstatistica", 13, 22, "Tabelas e gráficos",
      "Gráficos de linha, coluna e setor, com exercícios de leitura."),
    mat("uepa", 19, 33, "Média, mediana e moda",
      "Aulas 2 e 3: como calcular e o que cada medida mostra, com atividades."),
    mat("uepa", 48, 54, "Desvio padrão e variância",
      "Aula 7: como medir se os dados estão próximos ou espalhados.")
  ]
};

// Temas que já tinham leitura mantêm os primeiros materiais e ganham os novos no fim.
export const readings: Record<string, Reading[]> = { ...firstReadings };
for (const [topicId, items] of Object.entries(libraryReadings)) {
  readings[topicId] = [...(firstReadings[topicId] ?? []), ...items];
}

export function readingsFor(topic: { id: string; curriculumId?: string }): readonly Reading[] {
  return readings[topic.curriculumId ?? topic.id] ?? [];
}
