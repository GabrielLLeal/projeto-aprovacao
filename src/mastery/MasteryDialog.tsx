import { ListChecks, X } from "lucide-react";
import { firstTestOutcomes, outcomeLabels, reviewOutcomes, type Outcome } from "./mastery";

export type MasteryRequest = { topicId: string; title: string; mode: "teste" | "diagnóstico" | "revisão" };

const intros: Record<MasteryRequest["mode"], string> = {
  teste: "Como foi o teste sem consulta no fim do bloco?",
  diagnóstico: "Como foi o diagnóstico sem consulta deste tema?",
  revisão: "Depois, marque como foi:",
};

export function MasteryDialog({ request, onChoose, onClose, onPractice }: {
  request: MasteryRequest;
  onChoose: (outcome: Outcome) => void;
  onClose: () => void;
  onPractice?: () => void;
}) {
  const options = request.mode === "revisão" ? reviewOutcomes : firstTestOutcomes;
  return <div className="modal-backdrop" onClick={onClose}>
    <div className="modal" onClick={e => e.stopPropagation()}>
      <div className="modal-head"><h2>{request.title}</h2><button className="icon-button" aria-label="Fechar" onClick={onClose}><X/></button></div>
      {request.mode === "revisão" && <ol className="review-steps">
        <li>Sem consultar nada, explique o tema com suas palavras.</li>
        <li>Resolva uma ou duas questões. {onPractice && <button type="button" className="text-button" onClick={onPractice}><ListChecks size={14}/> Ver exercícios</button>}</li>
      </ol>}
      <p>{intros[request.mode]}</p>
      <div className="mastery-options">
        {options.map(o => <button key={o} className="secondary-button full" onClick={() => onChoose(o)}>{outcomeLabels[o]}</button>)}
      </div>
      {request.mode !== "revisão" && <p className="muted">Acertar logo depois de estudar ainda não é consolidado. Esse nível só aparece numa revisão, depois de uma pausa.</p>}
    </div>
  </div>;
}
