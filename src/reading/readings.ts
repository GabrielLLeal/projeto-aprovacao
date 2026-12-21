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
  ]
};

export function readingsFor(topic: { id: string; curriculumId?: string }): readonly Reading[] {
  return readings[topic.curriculumId ?? topic.id] ?? [];
}
