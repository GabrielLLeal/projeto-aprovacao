import assert from "node:assert/strict";
import { test } from "node:test";
import { checkCount, checklist, countWords, essayName, essaysFrom, heavySentences, newEssay } from "../src/essay/essays.ts";

test("o texto do caderno antigo vira a primeira redação e nada é duplicado depois", () => {
  const [first, ...rest] = essaysFrom(null, "Texto antigo", "Minha redação", "2026-12-24");
  assert.deepEqual([first.text, first.title, rest.length], ["Texto antigo", "Minha redação", 0]);
  assert.deepEqual(essaysFrom(null, "  ", "Minha redação", "2026-12-24"), []);
  assert.deepEqual(essaysFrom([], "Texto antigo", "Minha redação", "2026-12-24"), []);
});

test("a checagem cobre as cinco competências, sem itens repetidos", () => {
  assert.equal(checklist.length, 5);
  assert.equal(new Set(checklist.flatMap(g => g.items.map(i => i.id))).size, checkCount);
});

test("só as frases com muitas vírgulas ou compridas são apontadas", () => {
  const commas = "O governo, a escola, a família, a mídia, todos têm um papel.";
  const long = Array(36).fill("palavra").join(" ") + ".";
  assert.deepEqual(heavySentences(`Frase curta, simples. ${commas}\n\n${long} Fim.`), [commas, long]);
  assert.deepEqual(heavySentences(""), []);
});

test("palavras e nome da redação", () => {
  assert.equal(countWords("  duas   palavras \n"), 2);
  assert.equal(countWords(" "), 0);
  const essay = newEssay("a", "2026-12-24");
  assert.equal(essayName(essay), "Redação sem título");
  assert.equal(essayName({ ...essay, theme: "Acesso à saúde" }), "Acesso à saúde");
});
