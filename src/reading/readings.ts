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

const sourceObmep = "Portal da Matemática · IMPA e OBMEP";

// Material teórico do Portal da Matemática. Cada PDF é curto e trata só do assunto, por isso abre na primeira página.
const obmep = (title: string, file: string, pages: number, note: string): Reading => ({
  title, source: sourceObmep, note, pages: pages + " páginas",
  url: "https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/" + file + "#page=1"
});

export const readings: Record<string, Reading[]> = {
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
    obmep("A operação de divisão", "gvxdy8uig2oks.pdf", 11,
      "Divisão exata e com resto, a partir de situações do dia a dia, com exemplos resolvidos."),
    obmep("MDC e MMC", "8ex39lt2qn8kw.pdf", 6,
      "Máximo divisor comum e mínimo múltiplo comum, com exemplos.")
  ],
  "Matemática-2": [
    obmep("Frações: o primeiro contato", "pe1af30ybf4c8.pdf", 9,
      "O que é uma fração e como ela representa partes de um todo."),
    obmep("Operações com frações", "c74t0xdd1340g.pdf", 10,
      "Continuação do material anterior, com exemplos resolvidos."),
    obmep("Números irracionais e reais", "66fugp2pn6o0o.pdf", 5,
      "Os números com infinitas casas decimais e o conjunto dos números reais.")
  ],
  "Matemática-3": [
    obmep("A noção de razão", "a2lelc7rz94w0.pdf", 6,
      "O que é razão, com muitos exercícios resolvidos."),
    obmep("Números diretamente e inversamente proporcionais", "c89zmw0n6cgks.pdf", 4,
      "Como reconhecer e usar os dois tipos de proporcionalidade."),
    obmep("Regra de três simples e composta", "d9k71v53ba8k0.pdf", 9,
      "O método passo a passo, com exemplos resolvidos.")
  ],
  "Matemática-4": [
    obmep("Introdução à porcentagem", "ddyecs8bh1s8w.pdf", 5,
      "A ideia de porcentagem desde o começo, com exemplos resolvidos."),
    obmep("Porcentagem, aumentos e descontos", "9r1apxq69s00s.pdf", 5,
      "Aumentos e descontos, o que o ENEM mais cobra neste tema.")
  ],
  "Matemática-5": [
    obmep("Potências: a ideia e os primeiros exemplos", "diz3nzk5t5sgg.pdf", 11,
      "O que é potência, com números naturais e frações, e exemplos resolvidos."),
    obmep("Propriedades da potenciação", "czuxfdkva680c.pdf", 9,
      "As propriedades das potências, explicadas com frações."),
    obmep("Exercícios resolvidos com potências e raízes", "cp69vde3je8s4.pdf", 3,
      "Mais difícil: expressões com potências e raízes, resolvidas passo a passo.")
  ],
  "Matemática-6": [
    obmep("Equações de primeiro grau a uma variável", "5w5mm3k6nicko.pdf", 4,
      "Como montar e resolver equações, com exemplos resolvidos.")
  ],
  "Matemática-7": [
    obmep("Equações do segundo grau: resultados básicos", "hdbg5325ylw8o.pdf", 12,
      "O que é a equação do segundo grau e como achar as raízes."),
    obmep("Sistemas de equações do 1º grau", "ddxv6wgo91k40.pdf", 6,
      "Como resolver sistemas, com exemplos resolvidos.")
  ],
  "Matemática-8": [
    obmep("O plano cartesiano", "c79yrburmegow.pdf", 10,
      "A base para ler e desenhar gráficos."),
    obmep("Função afim: noções básicas", "ht7q6u3su74kg.pdf", 11,
      "A função de 1º grau e o seu gráfico."),
    obmep("Função quadrática: definições, máximos e mínimos", "83bz2u7aae0w8.pdf", 5,
      "A função de 2º grau e o seu maior ou menor valor."),
    obmep("Gráfico da função quadrática e inequações", "a43rewocf8084.pdf", 8,
      "A parábola e as inequações de segundo grau.")
  ],
  "Matemática-9": [
    obmep("Semelhança de triângulos", "5vlz1w30j008o.pdf", 13,
      "Quando dois triângulos são semelhantes e como usar isso."),
    obmep("Relações métricas no triângulo retângulo", "crmu793z9dkws.pdf", 13,
      "As relações entre os lados do triângulo retângulo."),
    obmep("Áreas de figuras planas", "8ecat29hza808.pdf", 12,
      "Os resultados básicos sobre áreas."),
    obmep("O número π e o comprimento do círculo", "8e7s0r7ec6g4c.pdf", 5,
      "O que é π e como calcular o comprimento do círculo.")
  ],
  "Matemática-10": [
    obmep("Volumes e o princípio de Cavalieri", "coo40faiqnkss.pdf", 7,
      "O que é volume e como comparar sólidos."),
    obmep("Pirâmides", "7suqu1ob4bcwc.pdf", 6,
      "Volume e área de pirâmides."),
    obmep("Cilindro", "go2d4httl9ck8.pdf", 6,
      "Volume e área do cilindro."),
    obmep("Cone", "csffykj9zeo04.pdf", 6,
      "Volume e área do cone."),
    obmep("Esfera", "8155dzdqc7oc0.pdf", 5,
      "Primeira parte do estudo da esfera.")
  ],
  "Matemática-11": [
    obmep("Razões trigonométricas no triângulo retângulo", "5paynopd1s84w.pdf", 7,
      "Seno, cosseno e tangente no triângulo retângulo, com exemplos."),
    obmep("Seno, cosseno e tangente", "d5aj0ixxyn4kg.pdf", 14,
      "Continuação do estudo, no módulo de funções trigonométricas.")
  ],
  "Matemática-12": [
    obmep("Progressões aritméticas", "gfuoof00on40o.pdf", 5,
      "Definição e lei de formação da PA."),
    obmep("Soma dos termos de uma PA", "c2ewtv1sh7ccg.pdf", 5,
      "PAs de números inteiros e a soma dos termos."),
    obmep("Progressões geométricas", "cosyyelb57kgs.pdf", 5,
      "Definição e lei de formação da PG."),
    obmep("Soma dos termos de uma PG finita", "ddz2r7g2g34sw.pdf", 4,
      "A fórmula da soma, com exemplos resolvidos."),
    obmep("Juros simples e compostos", "coves0w34rkk0.pdf", 7,
      "Os dois tipos de juros, com muitos exercícios resolvidos.")
  ],
  "Matemática-13": [
    obmep("O princípio fundamental da contagem", "7sv28v642xc8k.pdf", 7,
      "A base de toda a análise combinatória, com exemplos resolvidos."),
    obmep("Arranjos e combinações simples", "dds0ww9e3tsgo.pdf", 9,
      "Quando a ordem importa e quando não importa."),
    obmep("O que é probabilidade?", "cwxho8oykn408.pdf", 7,
      "A ideia de probabilidade, com exemplos resolvidos."),
    obmep("Probabilidade: ferramentas básicas", "7t27369hjy80k.pdf", 7,
      "As regras de cálculo mais usadas, com exemplos.")
  ],
  "Matemática-14": [
    obmep("Introdução à estatística", "a1ydsm2c13404.pdf", 15,
      "Os primeiros conceitos de estatística, com exemplos."),
    obmep("Interpretação e análise de gráficos", "da1t45b3e8840.pdf", 17,
      "Leitura de gráficos, o que o ENEM mais cobra neste tema."),
    obmep("Medidas de posição", "9qz47th3e7ksc.pdf", 6,
      "Média, moda e mediana."),
    obmep("Medidas de dispersão", "hslstwwv3tw08.pdf", 4,
      "Variância e desvio padrão.")
  ]
};

export function readingsFor(topic: { id: string; curriculumId?: string }): readonly Reading[] {
  return readings[topic.curriculumId ?? topic.id] ?? [];
}
