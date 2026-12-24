import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, PenLine, Plus, Trash2 } from "lucide-react";
import { checkCount, checklist, countWords, essayName, essaysFrom, heavySentences, newEssay, type Essay, type Repertoire } from "./essays";
import "./essay.css";

type Props = {
  today: string;
  createId: () => string;
  read: <T>(key: string, fallback: T) => T;
  save: (key: string, value: unknown) => void;
};
const shortDate = (date: string) => new Date(`${date}T12:00:00`).toLocaleDateString("pt-BR");

export function EssayPage({ today, createId, read, save }: Props) {
  const [essays, setEssays] = useState<Essay[]>(() =>
    essaysFrom(read<Essay[] | null>("essays", null), read("essay", ""), read("essay-title", ""), today));
  const [repertoire, setRepertoire] = useState<Repertoire[]>(() => read("repertoire", []));
  const [openId, setOpenId] = useState<string | null>(null);
  useEffect(() => save("essays", essays), [essays]);
  useEffect(() => save("repertoire", repertoire), [repertoire]);

  const open = essays.find(essay => essay.id === openId);
  const write = () => {
    const essay = newEssay(createId(), today);
    setEssays(old => [essay, ...old]);
    setOpenId(essay.id);
  };
  const close = () => {
    // Uma redação aberta e deixada em branco não fica na lista.
    setEssays(old => old.filter(essay => essay.id !== openId || (essay.title + essay.theme + essay.text).trim()));
    setOpenId(null);
  };
  const remove = (essay: Essay) => {
    if (!confirm(`Excluir "${essayName(essay)}"? Não dá para desfazer.`)) return;
    setEssays(old => old.filter(item => item.id !== essay.id));
    setOpenId(null);
  };

  if (open) return <EssayEditor essay={open} repertoire={repertoire} onBack={close} onRemove={() => remove(open)}
    onChange={patch => setEssays(old => old.map(essay => essay.id === open.id ? { ...essay, ...patch, updatedAt: today } : essay))}/>;

  return <>
    <div className="page-heading">
      <div><div className="eyebrow">PROJETO APROVAÇÃO</div><h1>Redação</h1><p>Escreva, confira pelas 5 competências e guarde todos os seus textos.</p></div>
      <button className="primary-button" onClick={write}><Plus size={16}/> Nova redação</button>
    </div>
    <section className="panel essay-list" aria-label="Minhas redações">
      <h2>Minhas redações</h2>
      {essays.length ? <ul>{essays.map(essay => <li key={essay.id}>
        <div><strong>{essayName(essay)}</strong>
          <small>{shortDate(essay.createdAt)} · {countWords(essay.text)} palavras · {essay.checks.length} de {checkCount} itens conferidos</small></div>
        <button className="secondary-button" onClick={() => setOpenId(essay.id)}><PenLine size={14}/> Abrir</button>
      </li>)}</ul> : <p className="muted">Nenhuma redação ainda. A primeira pode ser só a introdução.</p>}
    </section>
    <RepertoirePanel items={repertoire} onAdd={item => setRepertoire(old => [...old, { ...item, id: createId() }])}
      onRemove={item => { if (confirm(`Excluir "${item.name}" do repertório?`)) setRepertoire(old => old.filter(x => x.id !== item.id)); }}/>
  </>;
}

function EssayEditor({ essay, repertoire, onChange, onBack, onRemove }: {
  essay: Essay; repertoire: Repertoire[];
  onChange: (patch: Partial<Essay>) => void; onBack: () => void; onRemove: () => void;
}) {
  const words = countWords(essay.text);
  const heavy = heavySentences(essay.text);
  const toggle = (id: string) => onChange({ checks: essay.checks.includes(id) ? essay.checks.filter(x => x !== id) : [...essay.checks, id] });
  return <>
    <div className="essay-bar">
      <button className="secondary-button" onClick={onBack}><ArrowLeft size={15}/> Minhas redações</button>
      <button className="danger-button" onClick={onRemove}><Trash2 size={15}/> Excluir</button>
    </div>
    <section className="panel essay-form">
      <label>Tema da proposta<input value={essay.theme} onChange={e => onChange({ theme: e.target.value })} placeholder="Copie a frase do tema"/></label>
      <label>Título (opcional)<input value={essay.title} onChange={e => onChange({ title: e.target.value })}/></label>
      {repertoire.length > 0 && <details><summary>Consultar meu repertório ({repertoire.length})</summary><RepertoireList items={repertoire}/></details>}
      <label>Texto<textarea className="essay-area" value={essay.text} onChange={e => onChange({ text: e.target.value })} placeholder="Comece pela introdução: apresente o tema e diga sua opinião."/></label>
      <p className="muted">{words} palavras, cerca de {Math.ceil(words / 10)} linhas à mão. No Enem, o limite é de 30 linhas. O texto é salvo enquanto você escreve.</p>
    </section>
    <section className="panel essay-check" aria-label="Antes de terminar">
      <h2>Antes de terminar</h2>
      <p className="muted">Releia o texto e marque só o que você conferiu.</p>
      {heavy.length > 0 && <div className="essay-heavy">
        <strong>{heavy.length === 1 ? "Uma frase para reler" : `${heavy.length} frases para reler`}</strong>
        <p>{heavy.length === 1 ? "Tem muitas vírgulas ou é comprida." : "Têm muitas vírgulas ou são compridas."} Veja se dá para dividir em duas.</p>
        <ul>{heavy.map((sentence, i) => <li key={i}>{sentence}</li>)}</ul>
      </div>}
      {checklist.map(group => <fieldset key={group.competence}><legend>{group.competence}</legend>
        {group.items.map(item => <label key={item.id}><input type="checkbox" checked={essay.checks.includes(item.id)} onChange={() => toggle(item.id)}/><span>{item.label}</span></label>)}
      </fieldset>)}
    </section>
  </>;
}

function RepertoireList({ items, onRemove }: { items: Repertoire[]; onRemove?: (item: Repertoire) => void }) {
  return <ul className="repertoire-list">{items.map(item => <li key={item.id}>
    <div><strong>{item.name}</strong><span>{item.idea}</span>{item.themes && <small>Serve para: {item.themes}</small>}</div>
    {onRemove && <button className="icon-button" aria-label={`Excluir ${item.name}`} onClick={() => onRemove(item)}><Trash2 size={15}/></button>}
  </li>)}</ul>;
}

function RepertoirePanel({ items, onAdd, onRemove }: {
  items: Repertoire[]; onAdd: (item: Omit<Repertoire, "id">) => void; onRemove: (item: Repertoire) => void;
}) {
  const [name, setName] = useState(""), [idea, setIdea] = useState(""), [themes, setThemes] = useState("");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !idea.trim()) return;
    onAdd({ name: name.trim(), idea: idea.trim(), themes: themes.trim() });
    setName(""); setIdea(""); setThemes("");
  };
  return <section className="panel essay-form" aria-label="Meu repertório">
    <h2>Meu repertório</h2>
    <p className="muted">Filmes, séries, livros e filósofos que você conhece de verdade. Anote a ideia, para usar só quando ela explicar o tema.</p>
    {items.length > 0 && <RepertoireList items={items} onRemove={onRemove}/>}
    <form onSubmit={submit}>
      <label>O que é<input required value={name} onChange={e => setName(e.target.value)} placeholder="Ex.: Breaking Bad"/></label>
      <label>Que ideia ele mostra<input required value={idea} onChange={e => setIdea(e.target.value)} placeholder="Ex.: um professor doente que não consegue pagar o tratamento"/></label>
      <label>Serve para quais temas<input value={themes} onChange={e => setThemes(e.target.value)} placeholder="Ex.: acesso à saúde, valorização do professor"/></label>
      <button className="secondary-button"><Plus size={15}/> Guardar</button>
    </form>
  </section>;
}
