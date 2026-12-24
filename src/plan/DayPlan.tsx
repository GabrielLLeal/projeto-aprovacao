import { CalendarClock, Check, Play, RefreshCw, RotateCcw } from "lucide-react";
import type { Topic } from "../studyTopics";
import { defaultPerDay, maxPerDay, paceFor, paceLabel, type planDay } from "./plan";
import "./plan.css";

const longDate = (date: string) => new Date(`${date}T12:00:00`).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
/** Revisar é lembrar do tema e fazer uma questão: bem menos que um bloco de estudo. */
const reviewMinutes = 10;
const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

type DayPlanProps = {
  plan: ReturnType<typeof planDay>;
  session: number;
  inProgress: (topic: Topic) => boolean;
  onStart: (topic: Topic) => void;
  onDone: (topic: Topic) => void;
  onSwap: (topic: Topic) => void;
  onMore: () => void;
  onReview: (topic: Topic) => void;
  onSkipReview: () => void;
  onAllReviews: () => void;
};

export function DayPlan({ plan, session, inProgress, onStart, onDone, onSwap, onMore, onReview, onSkipReview, onAllReviews }: DayPlanProps) {
  const { picks, doneToday, goal, more, review, reviewedToday, moreReviews } = plan;
  const todo = [picks.length && plural(picks.length, "tema", "temas"), review && "1 revisão"].filter(Boolean).join(" e ");
  const done = [doneToday && plural(doneToday, "tema", "temas"), reviewedToday && plural(reviewedToday, "revisão", "revisões")].filter(Boolean).join(" e ");
  return <section className="panel day-plan" aria-label="Plano de hoje">
    <h2>{todo ? `Hoje: ${todo}` : done ? "Meta de hoje cumprida" : goal ? "Nada pendente para hoje" : "Hoje é seu dia livre"}</h2>
    <p className="muted">{todo
      ? `Cerca de ${picks.length * session + (review ? reviewMinutes : 0)} minutos.${done ? ` Você já fez ${done} hoje.` : ""} O que não der para hoje volta amanhã, sem contar como atraso.`
      : done ? `Você fez ${done} hoje. Pode parar por aqui.`
      : goal ? "Escolha uma disciplina se quiser adiantar algum tema." : "Descanse ou adiante um tema, se quiser."}</p>
    {todo && <ul>
      {review && <li className="day-review">
        <div><small>{review.subject} · revisão curta</small><strong>{review.title}</strong></div>
        <div className="day-plan-actions">
          <button className="primary-button" onClick={() => onReview(review)}><RotateCcw size={14}/> Revisar</button>
          <button className="small-button" onClick={onSkipReview} title="Tirar a revisão da lista, só hoje">Hoje não</button>
        </div>
      </li>}
      {picks.map(topic => <li key={topic.id}>
      <div><small>{topic.subject}{inProgress(topic) && " · em andamento"}</small><strong>{topic.title}</strong></div>
      <div className="day-plan-actions">
        <button className="primary-button" onClick={() => onStart(topic)}><Play size={14}/> {inProgress(topic) ? "Continuar" : "Iniciar"}</button>
        <button className="secondary-button" onClick={() => onDone(topic)}><Check size={14}/> Concluir</button>
        <button className="small-button" onClick={() => onSwap(topic)} title="Mostrar outro tema no lugar deste, só hoje"><RefreshCw size={13}/> Trocar</button>
      </div>
    </li>)}</ul>}
    {moreReviews > 0 && <p className="muted day-more-reviews">Se sobrar tempo, há mais {plural(moreReviews, "revisão", "revisões")} na aba <button className="text-button" onClick={onAllReviews}>Revisão</button></p>}
    {!todo && more && <button className="secondary-button" onClick={onMore}><Play size={14}/> Quero mais um tema</button>}
  </section>;
}

type PaceProps = {
  today: string; exam: string; examIsEstimate: boolean; days: string[]; perDay: number;
  done: number; total: number; essentialOnly: boolean;
  onPerDay: (value: number) => void;
  onEssential: (value: boolean) => void;
  onExamDate: () => void;
};

export function PacePanel({ today, exam, examIsEstimate, days, perDay, done, total, essentialOnly, onPerDay, onEssential, onExamDate }: PaceProps) {
  const pace = paceFor({ today, exam, days, perDay, remaining: total - done });
  const month = new Date(`${today}T12:00:00`).toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
  const months = Math.round(pace.daysLeft / 30.4);
  const tight = pace.status === "apertado";
  const percent = total ? Math.round(done / total * 100) : 0;
  return <section className="panel pace" aria-label="Onde você está">
    <div className="pace-head">
      <div><small>{month[0].toUpperCase() + month.slice(1)}</small>
        <h2>{pace.daysLeft > 0 ? `Faltam ${plural(pace.daysLeft, "dia", "dias")} para o Enem` : "A data da prova já passou"}</h2>
        <p className="muted">{longDate(exam)}{examIsEstimate && " (data estimada, o Inep ainda não divulgou)"}{pace.daysLeft >= 60 && ` · cerca de ${months} meses`} <button className="text-button" onClick={onExamDate}>Mudar data</button></p></div>
      <span className={"pace-status " + (tight ? "tight" : "")}>{pace.status === "encerrado" ? "atualize a data" : pace.status}</span>
    </div>
    <div className="progress-track" role="img" aria-label={`${percent}% concluído`}><i style={{ width: `${percent}%`, background: "#7567e8" }}/></div>
    <p><b>{done} de {total}</b> {essentialOnly ? "temas essenciais concluídos" : "temas concluídos"}.{" "}
      {pace.status === "concluído" ? "Agora é revisão e prova antiga."
        : pace.status === "encerrado" ? "Informe a data da próxima prova para recalcular o ritmo."
        : tight ? `Para ver tudo até ${longDate(pace.contentEnd)}, ${Number.isFinite(pace.needed) ? `seriam ${paceLabel(pace.needed)}, mais a revisão` : "não sobram dias de estudo"}.`
        : `Para ver tudo com calma, basta concluir ${paceLabel(pace.needed)}. Os últimos ${pace.reserve} dias ficam para revisão e provas antigas.`}</p>
    <div className="pace-controls">
      <label>Temas por dia, contando a revisão
        <select value={perDay} onChange={event => onPerDay(Number(event.target.value) || defaultPerDay)}>
          {Array.from({ length: maxPerDay }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
        </select>
      </label>
      {tight && pace.suggested <= maxPerDay && <button className="secondary-button" onClick={() => onPerDay(pace.suggested)}><CalendarClock size={15}/> Ajustar para {pace.suggested} por dia</button>}
      {tight && !essentialOnly && <button className="secondary-button" onClick={() => onEssential(true)}>Estudar só o que mais cai</button>}
      {essentialOnly && <button className="secondary-button" onClick={() => onEssential(false)}>Voltar ao plano completo</button>}
    </div>
    {essentialOnly && <p className="muted">Reta final: o plano mostra só os temas de prioridade muito alta e não exige a sequência. Os outros continuam em Disciplinas.</p>}
  </section>;
}
