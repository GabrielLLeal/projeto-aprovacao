// Aulas gratuitas no YouTube: canal Universo Narrado (Física e Matemática) e Checklist ENEM 2027 da Plataforma Assaad.
// O link já abre no minuto em que o assunto começa (parâmetro t).
import videos from "./videos.json";

export type Video = { title: string; url: string; start: number; source: string };

const byTopic = videos as Record<string, Video[]>;

export function videosFor(topic: { id: string; curriculumId?: string }): readonly Video[] {
  return byTopic[topic.curriculumId ?? topic.id] ?? [];
}

export function startLabel(seconds: number): string {
  if (!seconds) return "do início";
  const h = Math.floor(seconds / 3600), m = Math.floor((seconds % 3600) / 60);
  return "a partir de " + (h ? h + "h" + String(m).padStart(2, "0") : m + " min");
}
