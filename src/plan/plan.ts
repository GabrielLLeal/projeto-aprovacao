/** Plano do dia: poucos temas por vez e ritmo calculado pelo tempo que falta até a prova. */
import { addDays } from "../mastery/mastery.ts";
import { priorityFor } from "../priority/planning.ts";
import type { Topic } from "../studyTopics.ts";

/** O Inep ainda não divulgou a data de 2027. Estimativa: primeiro domingo de novembro. */
export const estimatedExam = "2027-11-07";
export const defaultPerDay = 3;
export const maxPerDay = 6;

export type PlanTask = {
  id: string; topicId: string; date: string;
  status: "pendente" | "em andamento" | "concluído" | "pulado";
  pinned?: string;  // dia escolhido pelo aluno
  doneAt?: string;  // dia em que o tema foi concluído estudando
};
export type DayState = {
  date: string; swapped: string[]; extra: number;
  reviewed?: string[];  // temas revisados hoje
  noReview?: boolean;   // o aluno dispensou a revisão de hoje
};

const weekdays = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const subjectOrder = ["Matemática", "Português", "Redação", "Biologia", "História", "Química", "Geografia", "Física", "Filosofia"];
const orderOf = (subject: string) => {
  const index = subjectOrder.indexOf(subject);
  return index < 0 ? subjectOrder.length : index;
};

export const isEssential = (topic: Topic) => priorityFor(topic) === "Muito alta";
export const isStudyDay = (date: string, days: string[]) =>
  !days.length || days.includes(weekdays[new Date(`${date}T12:00:00`).getDay()]);

/** Tarefas antigas marcadas para o futuro contam como agendadas; as criadas pelo site, não. */
export const pinnedDate = (task: PlanTask | undefined, today: string) =>
  task?.pinned ?? (task && task.date > today && !task.id.startsWith("seed-") ? task.date : undefined);

export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T12:00:00Z`) - Date.parse(`${from}T12:00:00Z`)) / 86_400_000);
}

export function studyDaysBetween(from: string, to: string, days: string[]): number {
  let count = 0;
  for (let date = from; date < to; date = addDays(date, 1)) if (isStudyDay(date, days)) count++;
  return count;
}

type DayInput = {
  topics: Topic[]; tasks: PlanTask[]; unlocked: (topic: Topic) => boolean;
  today: string; perDay: number; day: DayState; days: string[]; essentialOnly?: boolean;
  reviews?: string[];  // temas com revisão vencida, da mais antiga para a mais nova
};

/** A revisão ocupa uma das vagas do dia. Com um tema só por dia, ela é opcional e não trava o avanço. */
export const newPerDay = (perDay: number) => Math.max(1, perDay - 1);

export function planDay({ topics, tasks, unlocked, today, perDay, day, days, essentialOnly, reviews = [] }: DayInput) {
  const byTopic = new Map(tasks.map(task => [task.topicId, task]));
  const statusOf = (topic: Topic) => byTopic.get(topic.id)?.status ?? "pendente";
  const { swapped, extra, reviewed = [], noReview = false }: DayState = day.date === today ? day : { date: today, swapped: [], extra: 0 };
  const doneToday = topics.filter(topic => statusOf(topic) === "concluído" && byTopic.get(topic.id)?.doneAt === today);
  const studyDay = isStudyDay(today, days);
  const due = reviews.map(id => topics.find(topic => topic.id === id))
    .filter((topic): topic is Topic => Boolean(topic) && statusOf(topic!) === "concluído" && !reviewed.includes(topic!.id));
  const review = studyDay && !noReview && !reviewed.length ? due[0] : undefined;
  const reviewSlot = studyDay && perDay > 1 && (review || reviewed.length) ? 1 : 0;
  const goal = (studyDay ? perDay - reviewSlot : 0) + extra;

  const open = topics.filter(topic =>
    !["concluído", "pulado"].includes(statusOf(topic)) && unlocked(topic) && !swapped.includes(topic.id) &&
    (pinnedDate(byTopic.get(topic.id), today) ?? "") <= today
  );
  const picks = open.filter(topic => pinnedDate(byTopic.get(topic.id), today));
  const used = new Set([...picks, ...doneToday].map(topic => topic.subject));

  const progress = new Map<string, number>();
  for (const subject of new Set(topics.map(topic => topic.subject))) {
    const list = topics.filter(topic => topic.subject === subject);
    progress.set(subject, list.filter(topic => statusOf(topic) === "concluído").length / list.length);
  }
  const rank = (topic: Topic) => [
    statusOf(topic) === "em andamento" ? 0 : 1,
    topic.subject === "Matemática" ? 0 : 1,
    progress.get(topic.subject)!, orderOf(topic.subject), topic.order
  ];
  const queue = open.filter(topic => !picks.includes(topic) && (!essentialOnly || isEssential(topic) || statusOf(topic) === "em andamento"))
    .sort((a, b) => {
      const left = rank(a), right = rank(b);
      const index = left.findIndex((value, i) => value !== right[i]);
      return index < 0 ? 0 : left[index] - right[index];
    });

  // Primeiro uma matéria de cada; só repete matéria se não houver outra opção.
  for (const repeat of [false, true]) {
    for (const topic of queue) {
      if (picks.length + doneToday.length >= goal) break;
      if (picks.includes(topic) || (!repeat && used.has(topic.subject))) continue;
      picks.push(topic);
      used.add(topic.subject);
    }
  }
  return {
    picks, doneToday: doneToday.length, goal, more: queue.some(topic => !picks.includes(topic)),
    review, reviewedToday: reviewed.length, moreReviews: due.length - (review ? 1 : 0)
  };
}

export type PaceInput = { today: string; exam: string; days: string[]; perDay: number; remaining: number };

export function paceFor({ today, exam, days, perDay, remaining }: PaceInput) {
  const daysLeft = daysBetween(today, exam);
  // O fim do período fica livre para revisão e provas antigas.
  const reserve = Math.min(30, Math.floor(Math.max(0, daysLeft) * .2));
  const contentEnd = addDays(exam, -reserve);
  const studyDays = studyDaysBetween(today, contentEnd, days);
  const needed = remaining ? (studyDays ? remaining / studyDays : Infinity) : 0;
  const capacity = newPerDay(perDay);

  let finish = today;
  if (days.length || remaining) {
    let left = Math.ceil(remaining / capacity);
    for (let guard = 0; left > 0 && guard < 3650; guard++) {
      if (isStudyDay(finish, days) && --left === 0) break;
      finish = addDays(finish, 1);
    }
  }
  const status: "concluído" | "encerrado" | "com folga" | "no ritmo" | "apertado" =
    !remaining ? "concluído" : daysLeft <= 0 ? "encerrado" :
    needed > capacity ? "apertado" : needed <= capacity / 2 ? "com folga" : "no ritmo";
  return { daysLeft, reserve, contentEnd, needed, finish, status, suggested: Math.ceil(needed) + 1 };
}

export function paceLabel(needed: number): string {
  if (needed > 1) return `${Math.ceil(needed)} temas por dia de estudo`;
  const every = Math.floor(1 / needed);
  return every <= 1 ? "1 tema por dia de estudo" : `1 tema a cada ${every} dias de estudo`;
}
