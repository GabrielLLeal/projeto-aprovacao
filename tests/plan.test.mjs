import assert from "node:assert/strict";
import { test } from "node:test";
import { initialSubjects, initialTopics } from "../src/studyTopics.ts";
import { daysBetween, isEssential, paceFor, paceLabel, pinnedDate, planDay, studyDaysBetween } from "../src/plan/plan.ts";

const today = "2026-12-24"; // quinta-feira
const days = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const seeds = initialSubjects.map(s => ({ id: "seed-" + s.id, topicId: s.name + "-1", date: "2026-12-21", status: "pendente" }));
const plan = (tasks, options = {}) => {
  const status = id => tasks.find(t => t.topicId === id)?.status;
  const unlocked = options.unlocked ?? (t => initialTopics.filter(x => x.subject === t.subject && x.order < t.order).every(x => status(x.id) === "concluído"));
  return planDay({ topics: initialTopics, tasks, unlocked, today, perDay: 3, day: { date: today, swapped: [], extra: 0 }, days, ...options });
};
const ids = result => result.picks.map(t => t.id);
const patch = (tasks, topicId, change) => tasks.map(t => t.topicId === topicId ? { ...t, ...change } : t);

test("o dia tem três temas de matérias diferentes, com Matemática", () => {
  assert.deepEqual(ids(plan(seeds)), ["Matemática-1", "Português-1", "Redação-1"]);
  assert.equal(plan(seeds, { perDay: 5 }).picks.length, 5);
});

test("concluir um tema reduz a lista sem trocar os outros", () => {
  const one = patch(seeds, "Matemática-1", { status: "concluído", doneAt: today });
  assert.deepEqual(ids(plan(one)), ["Português-1", "Redação-1"]);
  const all = patch(patch(one, "Português-1", { status: "concluído", doneAt: today }), "Redação-1", { status: "concluído", doneAt: today });
  const finished = plan(all);
  assert.deepEqual([finished.picks.length, finished.doneToday, finished.more], [0, 3, true]);
  assert.equal(plan(all, { day: { date: today, swapped: [], extra: 1 } }).picks.length, 1);
});

test("no dia seguinte Matemática continua e as outras matérias se revezam", () => {
  let tasks = seeds;
  for (const id of ["Matemática-1", "Português-1", "Redação-1"]) tasks = patch(tasks, id, { status: "concluído", doneAt: "2026-12-23" });
  assert.deepEqual(ids(plan(tasks)), ["Matemática-2", "Biologia-1", "História-1"]);
});

test("em andamento vem primeiro; trocar vale só para hoje", () => {
  const tasks = patch(seeds, "Física-1", { status: "em andamento" });
  assert.equal(ids(plan(tasks))[0], "Física-1");
  assert.ok(!ids(plan(tasks, { day: { date: today, swapped: ["Física-1"], extra: 0 } })).includes("Física-1"));
  assert.ok(ids(plan(tasks, { day: { date: "2026-12-23", swapped: ["Física-1"], extra: 0 } })).includes("Física-1"));
});

test("tema agendado aparece no dia certo e permanece se atrasar", () => {
  const at = date => patch(seeds, "Filosofia-1", { pinned: date });
  assert.equal(ids(plan(at(today)))[0], "Filosofia-1");
  assert.equal(ids(plan(at("2026-12-22")))[0], "Filosofia-1");
  assert.ok(!ids(plan(at("2026-12-30"), { perDay: 6 })).includes("Filosofia-1"));
  assert.equal(pinnedDate({ id: "seed-x", date: "2026-12-30" }, today), undefined);
  assert.equal(pinnedDate({ id: "meu", date: "2026-12-30" }, today), "2026-12-30");
});

test("dia fora do plano fica livre, mas aceita um tema extra", () => {
  const sunday = { today: "2026-12-27", day: { date: "2026-12-27", swapped: [], extra: 0 } };
  assert.equal(plan(seeds, sunday).picks.length, 0);
  assert.equal(plan(seeds, { ...sunday, day: { ...sunday.day, extra: 1 } }).picks.length, 1);
});

test("só o essencial mostra apenas prioridade muito alta", () => {
  const picks = plan(seeds, { essentialOnly: true, unlocked: isEssential, perDay: 6 }).picks;
  assert.equal(picks.length, 6);
  assert.ok(picks.every(isEssential));
});

test("o ritmo se ajusta ao tempo que falta", () => {
  assert.equal(daysBetween(today, "2027-11-07"), 318);
  assert.equal(studyDaysBetween("2026-12-21", "2026-12-28", days), 6);
  const base = { today, exam: "2027-11-07", days, perDay: 3, remaining: 99 };
  const calm = paceFor(base);
  assert.equal(calm.status, "com folga");
  assert.equal(calm.reserve, 30);
  assert.equal(paceLabel(calm.needed), "1 tema a cada 2 dias de estudo");
  const late = paceFor({ ...base, today: "2027-10-10" });
  assert.equal(late.status, "apertado");
  assert.ok(late.suggested > 3);
  assert.equal(paceFor({ ...base, remaining: 0 }).status, "concluído");
  assert.equal(paceFor({ ...base, exam: today }).status, "encerrado");
  assert.equal(paceFor({ ...base, today: "2027-11-06" }).needed > 3, true);
});
