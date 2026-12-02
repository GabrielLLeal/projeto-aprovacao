import { X } from "lucide-react";
import { firstTestOutcomes, outcomeLabels, reviewOutcomes, type Outcome } from "./mastery";

export type MasteryRequest = { topicId: string; title: string; mode: "teste" | "diagnóstico" | "revisão" };

const intros: Record<MasteryRequest["mode"], string> = {
  teste: "Como foi o teste sem consulta no fim do bloco?",
  diagnóstico: "Como foi o diagnóstico sem consulta deste tema?",
  revisão: "Como foi a revisão? Responda de memória antes de marcar.",
};

export function MasteryDialog({ request, onChoose, onClose }: {
  request: MasteryRequest;
  onChoose: (outcome: Outcome) => void;
  onClose: () => void;
}) {
  const options = request.mode === "revisão" ? reviewOutcomes : firstTestOutcomes;
  return <div className="modal-backdrop" onClick={onClose}>
    <div className="modal" onClick={e => e.stopPropagation()}>
      <div className="modal-head"><h2>{request.title}</h2><button className="icon-button" aria-label="Fechar" onClick={onClose}><X/></button></div>
      <p>{intros[request.mode]}</p>
      <div className="mastery-options">
        {options.map(o => <button key={o} className="secondary-button full" onClick={() => onChoose(o)}>{outcomeLabels[o]}</button>)}
      </div>
      {request.mode !== "revisão" && <p className="muted">Acertar logo depois de estudar ainda não é consolidado. Esse nível só aparece numa revisão, depois de uma pausa.</p>}
    </div>
  </div>;
}
