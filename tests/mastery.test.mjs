import assert from "node:assert/strict";
import { test } from "node:test";
import { concludes, dueReviews, registerOutcome } from "../src/mastery/mastery.ts";

test("intervalos seguem o método: travou 1, ajuda 2, sozinho 7, aplicou 15 e depois 30", () => {
  assert.equal(registerOutcome(undefined, "t", "travou", "2026-12-02").nextReview, "2026-12-03");
  assert.equal(registerOutcome(undefined, "t", "ajuda", "2026-12-02").nextReview, "2026-12-04");
  assert.equal(registerOutcome(undefined, "t", "sozinho", "2026-12-02").nextReview, "2026-12-09");
  const first = registerOutcome(undefined, "t", "aplicou", "2026-12-02");
  assert.equal(first.nextReview, "2026-12-17");
  assert.equal(registerOutcome(first, "t", "aplicou", "2026-12-17").nextReview, "2027-01-16");
});

test("travar não conclui o tema e rebaixa o domínio", () => {
  assert.equal(concludes("travou"), false);
  assert.equal(concludes("ajuda"), true);
  const r = registerOutcome(registerOutcome(undefined, "t", "sozinho", "2026-12-02"), "t", "travou", "2026-12-09");
  assert.equal(r.level, "não compreendido");
});

test("só aparecem revisões vencidas, das mais antigas para as mais novas", () => {
  const a = registerOutcome(undefined, "a", "sozinho", "2026-12-01");
  const b = registerOutcome(undefined, "b", "travou", "2026-12-01");
  const c = registerOutcome(undefined, "c", "ajuda", "2026-12-07");
  assert.deepEqual(dueReviews({ a, b, c }, "2026-12-08").map(r => r.topicId), ["b", "a"]);
});
