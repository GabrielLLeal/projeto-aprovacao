import type { Reading } from "./readings.ts";

// Livros usados nas leituras de todas as matérias, menos Matemática.
// Prioridade: universidades públicas e órgãos oficiais. O site guarda só o link.
const cecierj = "https://canal.cecierj.edu.br/";
const usp = "https://fep.if.usp.br/~profis/arquivo/docs_curriculares/SP/Cadernos%20SEESP/";
const inep = "https://download.inep.gov.br/";
const preVestibular = "Pré-vestibular Cecierj/Cederj (consórcio com UFRJ, UFF, UERJ e outras) · ";
const ceja = "CEJA, Fundação Cecierj · ";
const acervoUsp = "Caderno do Aluno SEE-SP · acervo do IF-USP · ";

const books = {
  fis1: [preVestibular + "Física 1", cecierj + "042022/cad642065613839097b51486f3ec3eec.pdf"],
  fis2: [preVestibular + "Física 2", cecierj + "082022/38a5937c498467424643ba7407bb47ec.pdf"],
  fisSp: [acervoUsp + "Física, 2ª série, vol. 2", usp + "Fisica/Fisica%20Aluno/FISICA_CAA_2s_Vol2_2010reduzido.pdf"],
  qui1: [preVestibular + "Química 1", cecierj + "042022/bd0ddf01b62abef5c845b32fb8f4d7b7.pdf"],
  qui2: [preVestibular + "Química 2", cecierj + "082022/c8dfbec649b10d408815537bce86d12b.pdf"],
  quiCeja6: [ceja + "Química, fascículo 6", cecierj + "052020/db411a98c1eac308e4c9516843ea90fe.pdf"],
  bio1: [preVestibular + "Biologia 1", cecierj + "042022/1f547a12bf877f2581ac6220a4360a3c.pdf"],
  bio2: [preVestibular + "Biologia 2", cecierj + "082022/91cd42e8703cee8a7e0ae86966c9e963.pdf"],
  bioVacinas: [acervoUsp + "Biologia, 1ª série, vol. 3", usp + "Biologia/Biologia%20Aluno/BIOLOGIA_CAA_1s_Vol3_2010reduzido.pdf"],
  bioDna: [acervoUsp + "Biologia, 2ª série, vol. 4", usp + "Biologia/Biologia%20Aluno/BIOLOGIA_CAA_2s_Vol4_2010reduzido.pdf"],
  bioReinos: [acervoUsp + "Biologia, 3ª série, vol. 2", usp + "Biologia/Biologia%20Aluno/BIOLOGIA_CAA_3s_Vol2_2010reduzido.pdf"],
  ciencias1: [ceja + "Ciências, fascículo 1", cecierj + "032020/10c7924f09c9d0d4be8ca70d7e2ebf7c.pdf"],
  natureza: ["Inep · Livro do Estudante, Ciências da Natureza (Ensino Médio)", inep + "educacao_basica/encceja/material_estudo/livro_estudante/ciencias_naturais_em_br.pdf"],
  lp1: [preVestibular + "Língua Portuguesa 1", cecierj + "042022/a205887b2635b3f593ce443d1603fa7d.pdf"],
  lp2: [preVestibular + "Língua Portuguesa 2", cecierj + "082022/36e75b0f1515ae46f5d91a65feaacd26.pdf"],
  lpCeja5: [ceja + "Língua Portuguesa, fascículo 5", cecierj + "052019/bacdad56847a13e3fc192035046cc9cc.pdf"],
  lpCeja9: [ceja + "Língua Portuguesa, fascículo 9", cecierj + "032020/004eead2326651bdbbfecb68f427763a.pdf"],
  lpCeja11: [ceja + "Língua Portuguesa, fascículo 11", cecierj + "052019/56c308a0f82bc7ea091dd9540a150607.pdf"],
  uece: ["UECE · Português Instrumental (UAB)", "https://educapes.capes.gov.br/bitstream/capes/560665/2/Livro%20%20Portugu%C3%AAs%20Inst.%20leitura_%20produ%C3%A7%C3%A3o%20de%20textos%20e%20an%C3%A1lise%20lingu%C3%ADstica.pdf"],
  hist1: [preVestibular + "História 1", cecierj + "042022/c6724e87dde159e2630c177fa0b34250.pdf"],
  hist2: [preVestibular + "História 2", cecierj + "082022/6d49c2731b128a0552eb2286dff68f52.pdf"],
  histCeja8: [ceja + "História, fascículo 8", cecierj + "052020/3238e906a0535c9842eb491373aa146b.pdf"],
  histAntiga: ["Cederj · História Antiga 2 (graduação)", cecierj + "012016/b97b80b6126338aee8beccda9dbfb154.pdf"],
  humanas: ["Inep · Livro do Estudante, Ciências Humanas (Ensino Médio)", inep + "educacao_basica/encceja/material_estudo/livro_estudante/ciencias_humanas_em_br.pdf"],
  geo1: [preVestibular + "Geografia 1, edição de 2015", cecierj + "122016/1ab9cf4b33ec4c3870a20ee4816b0edd.pdf"],
  geo2: [preVestibular + "Geografia 2", cecierj + "082022/3f47ad0d5373f228f96aecafd0a5aed9.pdf"],
  geoCeja2: [ceja + "Geografia, fascículo 2", cecierj + "052020/9c162123eca3623790d2217a33cb46ae.pdf"],
  geoCeja3: [ceja + "Geografia, fascículo 3", cecierj + "052020/a1f6146b37d1b264b0fe6b5e6e65f79c.pdf"],
  geoCeja5: [ceja + "Geografia, fascículo 5", cecierj + "052020/6e7b596791ad7275bcc5547c57ae1c88.pdf"],
  geoCeja7: [ceja + "Geografia, fascículo 7", cecierj + "052020/2d953aae4e32b58f6bffba423c5c354e.pdf"],
  geoCeja8: [ceja + "Geografia, fascículo 8", cecierj + "052020/ac9c618970c3e16d764bf391b145786a.pdf"],
  red1: [preVestibular + "Redação 1", cecierj + "042022/b886ed5205a32bfa31e496038756175f.pdf"],
  red2: [preVestibular + "Redação 2", cecierj + "082022/6ee1af911e961bf471e4ca8cc44b7ac2.pdf"],
  cartilha: ["Inep · A Redação do Enem 2026, Cartilha do(a) Participante", inep + "publicacoes/institucionais/avaliacoes_e_exames_da_educacao_basica/cartilha_enem_2026.pdf"],
  filo1: [ceja + "Filosofia, fascículo 1", cecierj + "052020/72d6b9ed72410bab051e3489e729e5fc.pdf"],
  filo2: [ceja + "Filosofia, fascículo 2", cecierj + "052020/6c82e3d0b8a70389930c6f328ed4db85.pdf"],
  filo3: [ceja + "Filosofia, fascículo 3", cecierj + "052020/1fbc9defffa62a407a538cc0041f19c2.pdf"],
  filo4: [ceja + "Filosofia, fascículo 4", cecierj + "052020/90c9dcdd912b048b7a73b42080be064a.pdf"],
  filoSp: [acervoUsp + "Filosofia, 2ª série, vol. 2", usp + "Filosofia/Caderno%20do%20Aluno/caderno-de-filosofia-2c2ba-ano-volume-2.pdf"],
  socio1: [ceja + "Sociologia, fascículo 1", cecierj + "052020/f5ce231896fef38a693ea883e7f15d56.pdf"]
} as const;

const pdf = (book: keyof typeof books, from: number, to: number, title: string, note: string): Reading => ({
  title, note, source: books[book][0],
  url: books[book][1] + "#page=" + from,
  pages: "p. " + from + " a " + to + " do PDF"
});

export const libraryReadings: Record<string, Reading[]> = {
  "Física-1": [
    pdf("fis1", 9, 24, "Grandezas físicas", "Unidades do SI, notação científica, escalares e vetores, com exercícios.")
  ],
  "Física-3": [
    pdf("fis1", 25, 34, "Movimento retilíneo uniforme", "Teoria e exercícios de vestibular sobre velocidade constante.")
  ],
  "Física-4": [
    pdf("fis1", 35, 48, "Movimento retilíneo uniformemente variado", "Aceleração, funções horárias e gráficos, com exercícios.")
  ],
  "Física-5": [
    pdf("fis1", 49, 56, "Queda livre", "O movimento só com a gravidade, com exercícios."),
    pdf("fis1", 57, 68, "Lançamento de projéteis", "Lançamento horizontal e oblíquo, separando os dois eixos do movimento.")
  ],
  "Física-6": [
    pdf("fis1", 101, 116, "Primeira lei de Newton", "Força, inércia e equilíbrio."),
    pdf("fis1", 117, 128, "Segunda lei de Newton", "Força resultante, massa e aceleração, com exercícios."),
    pdf("fis1", 129, 142, "Terceira lei de Newton e equilíbrio", "Ação e reação e as condições para um corpo ficar em equilíbrio.")
  ],
  "Física-7": [
    pdf("fis1", 157, 168, "Trabalho, potência e rendimento", "Como medir o trabalho de uma força e a potência de uma máquina."),
    pdf("fis1", 169, 176, "Energia cinética e trabalho", "A relação entre o trabalho e a mudança de velocidade."),
    pdf("fis1", 177, 188, "Energia potencial", "Energia guardada pela altura e pela mola."),
    pdf("fis2", 9, 16, "Energia mecânica", "Conservação da energia, com exercícios.")
  ],
  "Física-8": [
    pdf("fis2", 17, 26, "Impulso e quantidade de movimento", "As duas grandezas e a relação entre elas."),
    pdf("fis2", 27, 36, "Colisões", "Tipos de colisão e conservação da quantidade de movimento.")
  ],
  "Física-9": [
    pdf("fis2", 91, 104, "Hidrostática", "Pressão, densidade, Stevin, Pascal e Arquimedes."),
    pdf("fis1", 129, 142, "Condições de equilíbrio", "A parte de estática: quando as forças se equilibram.")
  ],
  "Física-10": [
    pdf("fis2", 177, 188, "Ondas", "Frequência, período, comprimento de onda e velocidade."),
    pdf("fis2", 189, 196, "Ondas estacionárias", "Tubos e cordas vibrantes: a física dos instrumentos musicais."),
    pdf("fis2", 127, 136, "Reflexão da luz", "Leis da reflexão e espelhos planos."),
    pdf("fis2", 149, 166, "Refração da luz", "Índice de refração, prismas e lentes.")
  ],
  "Física-11": [
    pdf("fis2", 105, 118, "Temperatura e calor", "Escalas, calor sensível, calor latente e mudanças de fase."),
    pdf("fis2", 119, 126, "Dilatação térmica", "Por que os materiais aumentam de tamanho ao aquecer."),
    pdf("fis2", 167, 176, "Comportamento dos gases", "Transformações dos gases e a equação geral."),
    pdf("fisSp", 21, 31, "Máquinas térmicas", "Como o calor vira movimento e o rendimento de um motor. É um caderno de atividades.")
  ],
  "Física-12": [
    pdf("fis2", 37, 46, "Eletrostática e lei de Coulomb", "Carga elétrica, eletrização e força entre cargas."),
    pdf("fis2", 47, 64, "Campo e potencial elétrico", "O que uma carga provoca ao redor dela, com exercícios.")
  ],
  "Física-13": [
    pdf("fis2", 65, 74, "Corrente, resistores e lei de Ohm", "A relação entre tensão, corrente e resistência.")
  ],
  "Física-14": [
    pdf("fis2", 75, 90, "Circuitos elétricos", "Associação em série e em paralelo, potência e consumo.")
  ],
  "Química-1": [
    pdf("qui1", 9, 21, "Aspectos macroscópicos da matéria", "Estados físicos, densidade, substâncias puras e misturas.")
  ],
  "Química-2": [
    pdf("qui1", 22, 32, "Métodos de separação", "Filtração, decantação, destilação e outros, com exercícios.")
  ],
  "Química-3": [
    pdf("qui1", 33, 56, "Elementos e átomos", "Dos primeiros modelos às partículas do átomo."),
    pdf("qui1", 57, 80, "Núcleo e eletrosfera", "Número atômico, massa e distribuição dos elétrons.")
  ],
  "Química-4": [
    pdf("qui1", 81, 98, "Tabela periódica", "Famílias, períodos e propriedades, com exercícios.")
  ],
  "Química-5": [
    pdf("qui1", 99, 128, "Ligações químicas", "Iônica, covalente e metálica, e o que cada uma muda no material.")
  ],
  "Química-6": [
    pdf("qui1", 129, 168, "Funções inorgânicas", "Ácidos, bases, sais e óxidos no dia a dia.")
  ],
  "Química-7": [
    pdf("qui2", 57, 94, "Reações químicas", "Equações, balanceamento e tipos de reação.")
  ],
  "Química-8": [
    pdf("qui2", 95, 118, "Cálculos químicos", "Mol, massa molar e estequiometria passo a passo.")
  ],
  "Química-9": [
    pdf("qui2", 119, 146, "Soluções", "Solubilidade, concentração e diluição, com exercícios.")
  ],
  "Química-10": [
    pdf("qui2", 147, 176, "Termoquímica e cinética química", "Calor das reações e o que muda a velocidade delas.")
  ],
  "Química-11": [
    pdf("qui2", 177, 190, "Equilíbrio químico", "Reações reversíveis e deslocamento do equilíbrio."),
    pdf("quiCeja6", 9, 37, "Equilíbrio químico e pH", "Mais explicado, com a escala de pH a partir da página 29.")
  ],
  "Química-12": [
    pdf("quiCeja6", 57, 81, "Oxirredução, pilhas e eletrólise", "Quem perde e quem ganha elétrons, e como a pilha funciona.")
  ],
  "Química-13": [
    pdf("qui2", 9, 56, "Química orgânica", "Cadeias de carbono, funções e nomes. É longo: divida em dois dias.")
  ],
  "Biologia-1": [
    pdf("bio1", 9, 16, "Funções vitais e tipos celulares", "O que todo ser vivo tem em comum."),
    pdf("ciencias1", 5, 20, "Classificação dos seres vivos", "Texto mais simples, com vírus, bactérias e protozoários.")
  ],
  "Biologia-2": [
    pdf("bio1", 103, 112, "Composição química dos seres vivos", "Água, ligações e acidez."),
    pdf("bio1", 113, 122, "Proteínas", "Do que são feitas e por que a forma importa."),
    pdf("bio1", 123, 134, "Enzimas", "O que faz uma enzima funcionar ou parar."),
    pdf("bio1", 29, 40, "Alimentos e energia", "Carboidratos, lipídios e proteínas na alimentação.")
  ],
  "Biologia-3": [
    pdf("bio2", 63, 82, "Membrana e transporte de substâncias", "O que entra e o que sai da célula."),
    pdf("bio2", 83, 110, "Metabolismo celular", "Respiração, fermentação e fotossíntese.")
  ],
  "Biologia-4": [
    pdf("bio2", 7, 24, "Núcleo, divisão celular e reprodução", "Mitose e meiose, com exercícios.")
  ],
  "Biologia-5": [
    pdf("bio2", 25, 40, "Leis da hereditariedade", "Leis de Mendel, cruzamentos e heredogramas.")
  ],
  "Biologia-6": [
    pdf("bio1", 81, 92, "Evolução", "Lamarck, Darwin e seleção natural."),
    pdf("bio1", 93, 102, "Especiação", "Como surge uma espécie nova.")
  ],
  "Biologia-7": [
    pdf("bio1", 135, 146, "Digestão e nutrição", "O caminho do alimento no corpo."),
    pdf("bio1", 147, 156, "Circulação e respiração", "Como o oxigênio chega às células."),
    pdf("bio1", 157, 166, "Excreção", "Rins e equilíbrio de água e sais."),
    pdf("bio1", 167, 180, "Reprodução humana", "Hormônios, ciclo menstrual e métodos contraceptivos.")
  ],
  "Biologia-8": [
    pdf("bioReinos", 3, 12, "Diversidade e desenvolvimento das plantas", "Grupos de plantas e o que mudou em cada um. É um caderno de atividades."),
    pdf("bioReinos", 13, 18, "Diversidade no reino animal", "Comparação entre os principais grupos de animais."),
    pdf("ciencias1", 25, 42, "Moluscos, anelídeos, artrópodes e equinodermos", "Texto simples e ilustrado sobre os invertebrados.")
  ],
  "Biologia-9": [
    pdf("bio1", 17, 28, "Energia e seres vivos", "Cadeias alimentares e fluxo de energia."),
    pdf("bio1", 47, 58, "Conceitos básicos de ecologia", "População, comunidade, ecossistema e ciclos."),
    pdf("bio1", 59, 66, "Relações ecológicas", "Quem ganha e quem perde na convivência entre espécies."),
    pdf("bio1", 67, 74, "Sociedade e meio ambiente", "Impactos humanos e conservação.")
  ],
  "Biologia-10": [
    pdf("bio2", 41, 62, "O material genético", "DNA, RNA e produção de proteínas: a base da biotecnologia."),
    pdf("bioDna", 3, 15, "Teste de DNA", "Como o DNA identifica uma pessoa. É um caderno de atividades."),
    pdf("bioDna", 16, 30, "Transgênicos", "Como se faz um transgênico e o debate sobre o uso.")
  ],
  "Biologia-11": [
    pdf("bio1", 75, 80, "Saúde, ambiente e mudanças climáticas", "Doenças, saneamento e clima."),
    pdf("bioVacinas", 16, 31, "Histórias de vacinação", "Como as vacinas foram descobertas e como protegem o corpo."),
    pdf("natureza", 139, 167, "Condições de saúde no Brasil", "Texto do Inep sobre indicadores, nutrição e prevenção.")
  ],
  "Português-1": [
    pdf("lp1", 147, 162, "Prática de leitura de textos não literários", "Como sair da superfície do texto e achar a ideia central."),
    pdf("lp1", 43, 58, "Argumentação", "Reconhecer tese, argumentos e intenção do autor.")
  ],
  "Português-2": [
    pdf("lp1", 27, 42, "Tipos textuais", "Narração, descrição, exposição, argumentação e injunção."),
    pdf("lp1", 59, 72, "Gêneros textuais", "Para que serve cada gênero e onde ele circula."),
    pdf("lp1", 9, 26, "Funções da linguagem", "O objetivo de quem fala: informar, convencer, emocionar.")
  ],
  "Português-3": [
    pdf("uece", 88, 97, "Acentuação gráfica", "Regras de acento, o acordo ortográfico e uso de minúsculas.")
  ],
  "Português-4": [
    pdf("lp1", 101, 118, "Tempos e modos verbais", "O verbo e o sentido que cada tempo dá à frase."),
    pdf("lpCeja5", 13, 20, "Pronomes", "Tipos de pronome e quando usar cada um."),
    pdf("lpCeja9", 33, 37, "Adjetivo e interjeição", "Como a posição do adjetivo muda o sentido.")
  ],
  "Português-5": [
    pdf("lpCeja5", 31, 36, "Sujeito e predicado", "Achar o sujeito, o núcleo e os tipos de sujeito. Texto simples.")
  ],
  "Português-6": [
    pdf("lpCeja11", 33, 38, "Coordenação e subordinação", "Período simples e composto, com exemplos de uma crônica."),
    pdf("lp1", 85, 100, "Conectivos", "O sentido que cada conjunção cria entre as orações.")
  ],
  "Português-7": [
    pdf("uece", 66, 75, "Concordância nominal e verbal", "Regras, casos especiais e exercícios."),
    pdf("uece", 76, 79, "Regência verbal e nominal", "Quando o verbo ou o nome pede preposição."),
    pdf("lpCeja9", 13, 17, "Concordância, versão resumida", "As regras principais em poucas páginas.")
  ],
  "Português-8": [
    pdf("lp1", 73, 84, "Coesão", "Como as partes do texto se ligam."),
    pdf("red2", 69, 82, "Vírgula e crase", "Quando usar e quando não usar, com exercícios.")
  ],
  "Português-9": [
    pdf("lp1", 119, 136, "Figuras de linguagem", "Metáfora, metonímia, ironia e outras, com exercícios.")
  ],
  "Português-10": [
    pdf("lp1", 137, 146, "Variação linguística e identidade social", "Por que falamos diferente e o que é preconceito linguístico.")
  ],
  "Português-11": [
    pdf("lp2", 9, 28, "Quinhentismo, Barroco e Arcadismo", "A literatura do período colonial."),
    pdf("lp2", 29, 48, "Romantismo", "As três gerações da poesia e a prosa."),
    pdf("lp2", 49, 80, "Do Realismo ao Simbolismo", "Realismo, Naturalismo, Parnasianismo e Simbolismo."),
    pdf("lp2", 81, 150, "Pré-Modernismo e Modernismo", "O período que mais cai. É longo: leia uma fase por dia.")
  ],
  "História-1": [
    pdf("humanas", 97, 113, "Cidadania", "Começa na Grécia e em Roma e chega até hoje. Texto curto do Inep, bom para começar."),
    pdf("histAntiga", 101, 132, "As estruturas políticas das cidades gregas", "Atenas, Esparta e a democracia. É livro de graduação, mais denso."),
    pdf("histAntiga", 217, 254, "Roma no período republicano", "Expansão, política e conflitos sociais. Também é de graduação.")
  ],
  "História-2": [
    pdf("hist1", 9, 26, "África, Ásia e Europa entre os séculos X e XV", "O feudalismo ao lado das outras sociedades da época."),
    pdf("hist1", 27, 42, "Transformações da Europa, parte 1", "A crise do mundo feudal e a formação dos Estados.")
  ],
  "História-3": [
    pdf("hist1", 43, 56, "Transformações da Europa, parte 2", "Humanismo, Renascimento e reformas religiosas.")
  ],
  "História-4": [
    pdf("hist1", 57, 70, "Expansão marítima", "O encontro entre europeus, africanos e asiáticos."),
    pdf("hist1", 71, 86, "Povos indígenas e colonização espanhola", "Conquista, trabalho e resistência."),
    pdf("hist1", 87, 100, "Colonizações inglesa e francesa", "Os povos indígenas da América do Norte e a ocupação.")
  ],
  "História-5": [
    pdf("hist1", 101, 118, "Povos indígenas e colonização portuguesa", "Economia, escravidão e sociedade no Brasil colonial.")
  ],
  "História-6": [
    pdf("hist1", 119, 134, "Sistemas políticos liberais na Europa", "Iluminismo e Revolução Francesa."),
    pdf("hist1", 135, 150, "O sistema capitalista mundial", "Revolução Industrial e seus efeitos."),
    pdf("hist1", 151, 164, "Independências nas Américas", "Como as colônias viraram países.")
  ],
  "História-7": [
    pdf("hist1", 165, 178, "Independência e Estado imperial", "De 1808 à construção do Império."),
    pdf("hist1", 179, 190, "Economia e sociedade no Império", "Café, escravidão e abolição."),
    pdf("hist2", 47, 62, "Primeira República", "Coronelismo, revoltas e trabalho (1889 a 1930)."),
    pdf("hist2", 63, 78, "Primeiro governo Vargas", "Da Revolução de 1930 ao Estado Novo.")
  ],
  "História-8": [
    pdf("hist2", 9, 28, "Imperialismo, Primeira Guerra e revoluções russas", "As causas e as consequências."),
    pdf("hist2", 29, 46, "Nazifascismo e Segunda Guerra", "A ascensão dos regimes totalitários e a guerra."),
    pdf("hist2", 79, 96, "Guerra Fria e lutas de libertação", "O mundo dividido e a descolonização da África e da Ásia.")
  ],
  "História-9": [
    pdf("hist2", 129, 146, "A ditadura civil-militar no Brasil", "Repressão, economia e resistência (1964 a 1985)."),
    pdf("histCeja8", 9, 27, "Redemocratização", "Diretas Já, Constituição de 1988 e os anos 1980 e 1990."),
    pdf("hist2", 113, 128, "Ditaduras nas Américas", "O Brasil comparado aos países vizinhos.")
  ],
  "História-10": [
    pdf("histCeja8", 38, 60, "Para entender o mundo em que vivemos", "Neoliberalismo, lutas antiglobalização e o Brasil recente.")
  ],
  "Geografia-1": [
    pdf("geo1", 91, 98, "Fundamentos de cartografia", "Escala, coordenadas e leitura de mapas."),
    pdf("geoCeja2", 38, 51, "Representações do espaço", "Mapas e projeções, em texto mais simples.")
  ],
  "Geografia-2": [
    pdf("geoCeja7", 10, 40, "Transformações do relevo", "O que forma e desgasta o relevo, e o relevo brasileiro.")
  ],
  "Geografia-3": [
    pdf("geo1", 49, 60, "Tipos climáticos do Brasil", "Circulação do ar e os climas."),
    pdf("geo1", 61, 74, "Biomas e domínios do relevo", "Vegetação e paisagens brasileiras."),
    pdf("geoCeja8", 42, 57, "Domínios morfoclimáticos", "As regiões naturais do Brasil e o que ameaça cada uma.")
  ],
  "Geografia-4": [
    pdf("geoCeja7", 54, 83, "Recursos hídricos", "Ciclo da água, bacias hidrográficas do Brasil e impactos humanos.")
  ],
  "Geografia-5": [
    pdf("geo1", 7, 18, "Dinâmica mundial da população", "Crescimento, teorias e pirâmides etárias."),
    pdf("geo1", 19, 32, "A população brasileira", "Quem somos, onde vivemos e como isso mudou."),
    pdf("geo2", 73, 94, "Urbanização", "Redes urbanas, metrópoles e segregação."),
    pdf("geo2", 95, 118, "Urbanização no Brasil", "O crescimento das cidades e a indústria.")
  ],
  "Geografia-6": [
    pdf("geo2", 119, 128, "Sistemas agrários", "As formas de produzir no campo."),
    pdf("geo2", 129, 150, "Estrutura agrária brasileira", "Terra, agronegócio e lutas sociais."),
    pdf("geo2", 9, 30, "A industrialização no mundo", "As fases da indústria e as desigualdades."),
    pdf("geo2", 31, 46, "A indústria no Brasil", "As etapas da economia brasileira.")
  ],
  "Geografia-7": [
    pdf("geo2", 47, 72, "Geopolítica contemporânea", "Da Guerra Fria ao mundo atual, com exercícios."),
    pdf("geoCeja2", 8, 20, "Fronteiras e espaços de conflito", "Território, poder e solidariedade, em texto mais simples.")
  ],
  "Geografia-8": [
    pdf("geoCeja5", 41, 59, "Globalização e redes", "Comunicação, transportes, produção e quem ganha ou perde."),
    pdf("geo2", 151, 170, "Redes no Brasil", "Comunicação, transporte e energia.")
  ],
  "Geografia-9": [
    pdf("geo1", 75, 90, "As questões ambientais", "Problemas ambientais e acordos internacionais."),
    pdf("geoCeja8", 9, 27, "Mudanças climáticas", "Tempo, clima, efeito estufa e soluções.")
  ],
  "Geografia-10": [
    pdf("geo1", 33, 48, "Regiões brasileiras", "Formas de dividir o Brasil e características de cada região."),
    pdf("geoCeja3", 9, 20, "Um Brasil de desigualdades", "Censo, IDH e condições de vida. Os dados são de 2010.")
  ],
  "Redação-1": [
    pdf("red1", 25, 36, "Caracterização da dissertação argumentativa", "O que diferencia esse tipo de texto dos outros.")
  ],
  "Redação-2": [
    pdf("red1", 37, 48, "Interpretação do tema", "Como não fugir do tema nem ficar pela metade."),
    pdf("red1", 49, 58, "Projeto do texto", "Organizar as ideias antes de escrever.")
  ],
  "Redação-3": [
    pdf("red1", 59, 70, "Introdução: a tese", "Dizer com clareza o que você defende."),
    pdf("red1", 71, 82, "Introdução: a contextualização", "Jeitos de abrir o texto e chegar à tese.")
  ],
  "Redação-4": [
    pdf("red1", 97, 106, "Desenvolvimento: argumentação", "Montar um parágrafo que prova a tese."),
    pdf("red1", 107, 114, "Desenvolvimento: falhas argumentativas", "Os erros que enfraquecem um argumento."),
    pdf("cartilha", 30, 33, "Competência III", "O que o corretor espera da seleção e da organização das ideias.")
  ],
  "Redação-5": [
    pdf("red2", 41, 48, "Repertório sociocultural", "Escolher e ligar a referência ao argumento."),
    pdf("red2", 49, 60, "Uso dos textos motivadores", "Aproveitar os textos da prova sem copiar.")
  ],
  "Redação-6": [
    pdf("red1", 115, 128, "Coesão textual", "Conectivos e retomadas, com exercícios."),
    pdf("cartilha", 34, 36, "Competência IV", "Como a coesão é avaliada no Enem.")
  ],
  "Redação-7": [
    pdf("red2", 31, 40, "Proposta de intervenção", "Os cinco elementos, com exemplos."),
    pdf("cartilha", 37, 40, "Competência V", "O texto oficial sobre a proposta e os direitos humanos.")
  ],
  "Redação-8": [
    pdf("cartilha", 8, 12, "Como a redação é avaliada", "Quem corrige, a nota e o que leva à nota zero."),
    pdf("cartilha", 14, 40, "As cinco competências", "Os níveis de nota de cada uma, na versão oficial."),
    pdf("red2", 7, 22, "Características e competências", "A mesma matéria explicada por professores, com exercícios.")
  ],
  "Redação-9": [
    pdf("red2", 23, 30, "Projeto estratégico do texto", "Um plano para usar no dia da prova."),
    pdf("red2", 83, 92, "Exercícios de roteirização 1", "Treine o roteiro antes de escrever o texto inteiro."),
    pdf("red2", 93, 100, "Exercícios de roteirização 2", "Mais temas para planejar e escrever.")
  ],
  "Filosofia-1": [
    pdf("filo4", 41, 53, "Filosofia política", "Da cidade grega à política de hoje.")
  ],
  "Filosofia-2": [
    pdf("filo4", 7, 29, "Ética e moral", "Aristóteles, Agostinho, Kant e a crise dos valores.")
  ],
  "Filosofia-3": [
    pdf("filo1", 18, 27, "Os primeiros filósofos", "Os pré-socráticos e a busca pela origem das coisas."),
    pdf("filo1", 41, 44, "O ser humano para os antigos", "Do mito à razão."),
    pdf("filo2", 12, 18, "O conhecimento para os antigos", "Platão, Aristóteles e a verdade.")
  ],
  "Filosofia-4": [
    pdf("filo2", 9, 30, "O que é conhecer?", "Dos antigos a Descartes e ao sujeito moderno."),
    pdf("filo2", 45, 57, "Lógica e filosofia da ciência", "O que faz um conhecimento ser científico.")
  ],
  "Filosofia-5": [
    pdf("filo1", 45, 48, "O homem medieval", "A relação entre fé e razão."),
    pdf("filo2", 19, 21, "O conhecimento na Idade Média", "Agostinho, Tomás de Aquino e Ockham."),
    pdf("filo4", 16, 20, "O cristianismo e a ética do amor", "A ética em Agostinho.")
  ],
  "Filosofia-6": [
    pdf("socio1", 39, 56, "Lazer, consumo e indústria cultural", "Cultura de massa e consumismo. A indústria cultural começa na página 49."),
    pdf("filoSp", 28, 35, "Indústria cultural: atividades", "Um trecho original e exercícios com propaganda.")
  ],
  "Filosofia-7": [
    pdf("filo3", 9, 22, "O belo e o pensamento estético", "Platão, Aristóteles, Kant e Nietzsche."),
    pdf("filo3", 37, 51, "Filosofia da arte", "A arte e o espírito de cada época.")
  ]
};
