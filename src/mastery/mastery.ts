/** Domínio por tema e revisão espaçada (método do Gabriel). */

export type Outcome = "travou" | "ajuda" | "sozinho" | "aplicou";
export type MasteryLevel = "não compreendido" | "parcial" | "funcional" | "consolidado";

export type MasteryRecord = {
  topicId: string;
  level: MasteryLevel;
  lastOutcome: Outcome;
  lastReview: string;   // AAAA-MM-DD
  nextReview: string;   // AAAA-MM-DD
  applied: number;      // quantas vezes aplicou em situação nova após pausa
};

export const outcomeLabels: Record<Outcome, string> = {
  travou: "Travei / não consegui responder",
  ajuda: "Precisei de pista ou ajuda",
  sozinho: "Expliquei sozinho, sem consulta",
  aplicou: "Apliquei em situação nova, após uma pausa",
};

export const levelIcons: Record<MasteryLevel, string> = {
  "não compreendido": "🔴",
  parcial: "🟡",
  funcional: "🟢",
  consolidado: "🔵",
};

const levelFor: Record<Outcome, MasteryLevel> = {
  travou: "não compreendido",
  ajuda: "parcial",
  sozinho: "funcional",
  aplicou: "consolidado",
};

export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T12:00:00`);
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Intervalos: travou → próxima sessão (1 dia); ajuda → 2 dias; sozinho → 7; aplicou → 15 e depois 30. */
export function intervalFor(outcome: Outcome, appliedBefore: number): number {
  if (outcome === "travou") return 1;
  if (outcome === "ajuda") return 2;
  if (outcome === "sozinho") return 7;
  return appliedBefore === 0 ? 15 : 30;
}

/** Resultados aceitos logo após estudar: "aplicou" só vale em revisão, depois de uma pausa. */
export const firstTestOutcomes: Outcome[] = ["travou", "ajuda", "sozinho"];
export const reviewOutcomes: Outcome[] = ["travou", "ajuda", "sozinho", "aplicou"];

export function registerOutcome(previous: MasteryRecord | undefined, topicId: string, outcome: Outcome, date: string): MasteryRecord {
  const appliedBefore = previous?.applied ?? 0;
  return {
    topicId,
    level: levelFor[outcome],
    lastOutcome: outcome,
    lastReview: date,
    nextReview: addDays(date, intervalFor(outcome, appliedBefore)),
    applied: outcome === "aplicou" ? appliedBefore + 1 : appliedBefore,
  };
}

/** Travar não conclui o tema: ele continua em andamento e volta na próxima sessão. */
export const concludes = (outcome: Outcome) => outcome !== "travou";

export function dueReviews(records: Record<string, MasteryRecord>, date: string): MasteryRecord[] {
  return Object.values(records)
    .filter(r => r.nextReview <= date)
    .sort((a, b) => a.nextReview.localeCompare(b.nextReview));
}
