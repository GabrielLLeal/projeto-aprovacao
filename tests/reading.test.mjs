import assert from "node:assert/strict";
import { test } from "node:test";
import { curriculum } from "../src/curriculum.ts";
import { readings, readingsFor } from "../src/reading/readings.ts";

const topicIds = new Set(Object.entries(curriculum).flatMap(([subject, topics]) =>
  topics.map((_, index) => subject + "-" + (index + 1))
));

test("leituras apontam para temas existentes e para PDFs em https", () => {
  for (const [topicId, items] of Object.entries(readings)) {
    assert.ok(topicIds.has(topicId), topicId + " não existe no currículo");
    assert.ok(items.length > 0, topicId);
    const urls = new Set();
    for (const item of items) {
      for (const field of ["title", "source", "pages", "note"]) {
        assert.ok(item[field]?.trim(), topicId + " · " + field);
      }
      const url = new URL(item.url);
      assert.equal(url.protocol, "https:", topicId);
      assert.match(url.pathname, /\.pdf$/i, topicId + " · não é PDF");
      assert.match(url.hash, /^#page=\d+$/, topicId + " · página inicial");
      assert.ok(!urls.has(item.url), topicId + " · link repetido");
      urls.add(item.url);
    }
  }
});

test("todos os temas têm leitura em PDF", () => {
  assert.deepEqual([...topicIds].filter(id => !readings[id]?.length), []);
});

test("os temas de Cinemática têm leitura e o vínculo usa o id do currículo", () => {
  for (const id of ["Física-2", "Física-3", "Física-4", "Física-5"]) {
    assert.ok(readingsFor({ id }).length > 0, id);
  }
  assert.equal(readingsFor({ id: "local-123", curriculumId: "Física-2" }), readings["Física-2"]);
  assert.deepEqual(readingsFor({ id: "tema-sem-leitura" }), []);
});

test("aulas em vídeo apontam para temas existentes e para o YouTube", async () => {
  const { readFileSync } = await import("node:fs");
  const videos = JSON.parse(readFileSync(new URL("../src/reading/videos.json", import.meta.url), "utf8"));
  assert.ok(Object.keys(videos).length > 0);
  for (const [topicId, items] of Object.entries(videos)) {
    assert.ok(topicIds.has(topicId), topicId + " não existe no currículo");
    for (const item of items) {
      assert.ok(item.title?.trim(), topicId + " · título");
      assert.ok(item.source?.trim(), topicId + " · canal");
      const url = new URL(item.url);
      assert.equal(url.protocol, "https:", topicId);
      assert.equal(url.hostname, "www.youtube.com", topicId);
      assert.ok(url.searchParams.get("v"), topicId + " · vídeo");
      assert.equal(item.start, Number(url.searchParams.get("t")?.replace("s", "") ?? 0), topicId + " · início");
    }
  }
});
