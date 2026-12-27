import { useRef, useState, type KeyboardEvent } from "react";
import type { Project } from "../content";
import ProjectVisual from "./Visuals";

export default function ProjectCard({ project: p, flip }: { project: Project; flip: boolean }) {
  const tabs = [
    { name: p.limits ? "Results" : "What I built", items: p.result },
    { name: "How it works", items: p.method },
    ...(p.limits ? [{ name: "Limits", items: p.limits }] : []),
  ];
  const [open, setOpen] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: KeyboardEvent) {
    const next = ({ ArrowRight: open + 1, ArrowLeft: open - 1, Home: 0, End: tabs.length - 1 } as Record<string, number>)[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const i = (next + tabs.length) % tabs.length;
    setOpen(i);
    buttons.current[i]?.focus();
  }

  return (
    <article id={p.id} className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-2">
      <div className={`min-w-0 ${flip ? "lg:order-2" : ""}`}>
        <h3 className="text-[1.7rem] md:text-[2rem]">
          <span className="mb-2 block text-lg leading-snug font-semibold tracking-normal text-accent">{p.name}</span>
          {p.headline}
        </h3>
        <p className="mt-3 text-[0.95rem] text-soft">{p.context}</p>
        <p className="mt-5">{p.summary}</p>

        <div role="tablist" aria-label={`${p.name} details`} onKeyDown={onKey} className="mt-7 flex gap-6 border-b border-line">
          {tabs.map((t, i) => (
            <button
              key={t.name} type="button" role="tab" id={`${p.id}-tab-${i}`} aria-controls={`${p.id}-panel-${i}`}
              aria-selected={open === i} tabIndex={open === i ? 0 : -1} onClick={() => setOpen(i)}
              ref={(el) => { buttons.current[i] = el; }}
              className={`-mb-px min-h-11 border-b-[3px] font-semibold ${open === i ? "border-accent" : "border-transparent text-soft hover:text-ink"}`}
            >
              {t.name}
            </button>
          ))}
        </div>
        {/* Panels share one grid cell, so switching tabs never moves the page. */}
        <div className="grid">
          {tabs.map((t, i) => (
            <div key={t.name} role="tabpanel" id={`${p.id}-panel-${i}`} aria-labelledby={`${p.id}-tab-${i}`} className={`col-start-1 row-start-1 pt-5 ${open === i ? "" : "invisible"}`}>
              <ul className="grid list-disc gap-2.5 pl-5 marker:text-accent">{t.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[0.95rem] text-soft"><span className="font-semibold text-ink">Built with </span>{p.tools.join(", ")}</p>
        {p.links?.map((l) => <a key={l.href} className="link mt-3 inline-block font-semibold" href={l.href}>{l.label}</a>)}
      </div>

      <div className="grid min-w-0 gap-8 rounded-lg bg-panel p-6 md:p-9">
        <ProjectVisual visual={p.visual} />
        {p.image && (
          <figure className="m-0">
            <img src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} loading="lazy" className="h-auto max-h-64 w-full rounded object-cover object-bottom" />
            <figcaption className="mt-3 text-[0.95rem] text-soft">{p.image.caption}</figcaption>
          </figure>
        )}
      </div>
    </article>
  );
}
