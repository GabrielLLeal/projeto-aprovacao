/** Caderno de redações: textos guardados, checagem pelas 5 competências e repertório pessoal. */
export type Essay = {
  id: string; title: string; theme: string; text: string;
  createdAt: string; updatedAt: string;  // AAAA-MM-DD
  checks: string[];
};
export type Repertoire = { id: string; name: string; idea: string; themes: string };

export const checklist: { competence: string; items: { id: string; label: string }[] }[] = [
  { competence: "1. Escrita formal", items: [
    { id: "concordancia", label: "Conferi a concordância: cada verbo combina com quem faz a ação (as pessoas sabem, não as pessoas sabe)." },
    { id: "virgulas", label: "Dividi as frases longas e tirei a vírgula entre o sujeito e o verbo." },
  ] },
  { competence: "2. Tema e repertório", items: [
    { id: "tema", label: "Todos os parágrafos tratam do tema pedido, e não só do assunto geral." },
    { id: "repertorio", label: "O repertório ajuda a explicar o tema. Se servisse para qualquer redação, eu trocaria." },
  ] },
  { competence: "3. Argumentos", items: [
    { id: "tese", label: "Minha opinião está clara na introdução." },
    { id: "argumentos", label: "Cada parágrafo do desenvolvimento defende um argumento ligado a essa opinião." },
  ] },
  { competence: "4. Ligação das ideias", items: [
    { id: "coesao", label: "Os parágrafos e as frases estão ligados, sem repetir sempre o mesmo conectivo." },
  ] },
  { competence: "5. Proposta de intervenção", items: [
    { id: "proposta", label: "A proposta diz quem faz, o que faz, como, para quê e traz um detalhe a mais." },
    { id: "direitos", label: "A proposta responde ao problema que discuti e respeita os direitos humanos." },
  ] },
];
export const checkCount = checklist.reduce((sum, group) => sum + group.items.length, 0);

export const countWords = (text: string) => text.trim() ? text.trim().split(/\s+/).length : 0;

/** Frases para reler: muitas vírgulas ou compridas demais. É um aviso, não uma correção. */
export function heavySentences(text: string): string[] {
  return text.split(/(?<=[.!?…])\s+|\n+/).map(sentence => sentence.trim())
    .filter(sentence => (sentence.match(/,/g)?.length ?? 0) >= 4 || countWords(sentence) > 35);
}

export const newEssay = (id: string, date: string): Essay =>
  ({ id, title: "", theme: "", text: "", createdAt: date, updatedAt: date, checks: [] });

export const essayName = (essay: Essay) => essay.title.trim() || essay.theme.trim() || "Redação sem título";

/** O caderno antigo guardava um texto só; ele vira a primeira redação da lista. */
export function essaysFrom(saved: Essay[] | null, oldText: string, oldTitle: string, date: string): Essay[] {
  if (saved) return saved;
  return oldText.trim() ? [{ ...newEssay("caderno-antigo", date), title: oldTitle, text: oldText }] : [];
}
