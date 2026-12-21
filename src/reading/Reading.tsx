import { useEffect, useRef, useState } from "react";
import { BookOpenText, ExternalLink, ListChecks } from "lucide-react";
import { readingsFor } from "./readings";
import "./reading.css";

type Props = {
  topic: { id: string; curriculumId?: string; title: string };
  focus: boolean;
  onPractice?: () => void;
};

export function TopicReading({ topic, focus, onPractice }: Props) {
  const items = readingsFor(topic);
  const [index, setIndex] = useState(0);
  const section = useRef<HTMLElement>(null);
  useEffect(() => { setIndex(0); }, [topic.id]);
  useEffect(() => {
    if (focus && items.length) section.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [focus, topic.id, items.length]);
  if (!items.length) return null;
  const reading = items[Math.min(index, items.length - 1)];

  return <section className="topic-reading" ref={section} aria-labelledby="topic-reading-title">
    <div className="topic-reading-head">
      <h2 id="topic-reading-title"><BookOpenText size={19} aria-hidden="true"/> Leitura do tema</h2>
      <p>Leia o material indicado e depois resolva os exercícios do tema.</p>
    </div>
    {items.length > 1 && <div className="topic-reading-tabs" role="group" aria-label="Escolher material">
      {items.map((item, i) => (
        <button type="button" key={item.url} aria-pressed={i === index}
          className={i === index ? "active" : ""} onClick={() => setIndex(i)}>
          Material {i + 1}
        </button>
      ))}
    </div>}
    <div className="topic-reading-meta">
      <strong>{reading.title}</strong>
      <span>{reading.source} · {reading.pages}</span>
      <p>{reading.note}</p>
    </div>
    <iframe key={reading.url} className="topic-reading-frame" src={reading.url}
      title={"PDF: " + reading.title} loading="lazy"/>
    <p className="topic-reading-fallback">Se o PDF não aparecer acima, ou se você estiver no celular, abra em outra aba.</p>
    <div className="row-actions">
      <a className="secondary-button" href={reading.url} target="_blank" rel="noopener noreferrer">
        <ExternalLink size={15} aria-hidden="true"/> Abrir PDF em outra aba
      </a>
      {onPractice && <button type="button" className="primary-button" onClick={onPractice}>
        <ListChecks size={15} aria-hidden="true"/> Terminei a leitura: ir para os exercícios
      </button>}
    </div>
  </section>;
}
