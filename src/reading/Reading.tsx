import { useEffect, useRef, useState } from "react";
import { BookOpenText, ExternalLink, ListChecks, PlayCircle } from "lucide-react";
import { readingsFor } from "./readings";
import { startLabel, videosFor } from "./videos";
import "./reading.css";

type Props = {
  topic: { id: string; curriculumId?: string; title: string };
  focus: boolean;
  onPractice?: () => void;
};

export function TopicReading({ topic, focus, onPractice }: Props) {
  const items = readingsFor(topic);
  const videos = videosFor(topic);
  const [index, setIndex] = useState(0);
  const section = useRef<HTMLElement>(null);
  const hasContent = items.length > 0 || videos.length > 0;
  useEffect(() => { setIndex(0); }, [topic.id]);
  useEffect(() => {
    if (focus && hasContent) section.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [focus, topic.id, hasContent]);
  if (!hasContent) return null;
  const reading = items.length ? items[Math.min(index, items.length - 1)] : undefined;

  return <section className="topic-reading" ref={section} aria-labelledby="topic-reading-title">
    <div className="topic-reading-head">
      <h2 id="topic-reading-title">{reading
        ? <><BookOpenText size={19} aria-hidden="true"/> Leitura do tema</>
        : <><PlayCircle size={19} aria-hidden="true"/> Aula do tema</>}</h2>
      <p>{reading ? "Leia o material indicado e depois resolva os exercícios do tema."
        : "Assista à aula e depois resolva os exercícios do tema."}</p>
    </div>
    {reading && <>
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
      <p className="topic-reading-fallback">O PDF pode levar alguns segundos para aparecer. Se não aparecer, ou se você estiver no celular, abra em outra aba.</p>
    </>}
    {videos.length > 0 && <div className="topic-videos">
      <h3><PlayCircle size={16} aria-hidden="true"/> {reading ? "Se precisar, assista à aula" : "Aulas no YouTube"}</h3>
      <ul>
        {videos.map(video => (
          <li key={video.url}>
            <a href={video.url} target="_blank" rel="noopener noreferrer">
              Assistir aula: {video.title} <ExternalLink size={13} aria-hidden="true"/>
            </a>
            <span>{video.source} · {startLabel(video.start)}</span>
          </li>
        ))}
      </ul>
      <p>Aulas gratuitas no YouTube. O vídeo abre no ponto em que o assunto começa; quando a aula mudar de assunto, volte para cá.</p>
    </div>}
    <div className="row-actions">
      {reading && <a className="secondary-button" href={reading.url} target="_blank" rel="noopener noreferrer">
        <ExternalLink size={15} aria-hidden="true"/> Abrir PDF em outra aba
      </a>}
      {onPractice && <button type="button" className="primary-button" onClick={onPractice}>
        <ListChecks size={15} aria-hidden="true"/> {reading ? "Terminei a leitura: ir para os exercícios" : "Terminei: ir para os exercícios"}
      </button>}
    </div>
  </section>;
}
