"use client";

import { useRef, useState } from "react";
import { CATEGORIES, PROJECTS, type CategoryId, type Project } from "@/lib/site";
import Media from "./Media";

const labelOf = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)?.label;
const viewsOf = (p: Project) => `${p.views} vues${p.videoUrl ? "" : " (exemple)"}`;

export default function Realisations({ images }: { images: string[] }) {
  const [filter, setFilter] = useState<CategoryId>("tout");
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = PROJECTS.filter((p) => filter === "tout" || p.category === filter);

  const open = (project: Project) => {
    setSelected(project);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <section id="realisations" className="py-16 md:py-24">
      <div className="container-x">
        <h2 className="poster text-4xl md:text-6xl">Réalisations</h2>

        <div role="group" aria-label="Filtrer les réalisations" className="mb-8 mt-6 flex flex-wrap gap-x-7 border-b border-line">
          {CATEGORIES.map((c) => (
            <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)} className="min-h-12 cursor-pointer border-b-4 border-transparent font-bold text-muted hover:text-ink aria-pressed:border-gold aria-pressed:text-ink">
              {c.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="sr-only">{visible.length} réalisations affichées</p>

        <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <li key={p.asset}>
              <button type="button" onClick={() => open(p)} aria-haspopup="dialog" className="group block w-full cursor-pointer text-left">
                <Media asset={p.asset} alt={p.title} available={images.includes(p.asset)} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px" className="aspect-[4/3]" />
                <span className="mt-3 block text-sm text-muted">{labelOf(p.category)} · {viewsOf(p)}</span>
                <span className="poster mt-1 block text-2xl group-hover:text-gold">{p.title}</span>
                <span className="mt-2 block text-sm text-muted">{p.summary}</span>
                <span className="mt-3 inline-block border-b-2 border-gold pb-1 text-sm font-bold">Voir le détail</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Modale native : gère le focus et la touche Échap */}
      <dialog ref={dialog} onClose={() => setSelected(null)} onClick={(e) => e.target === dialog.current && close()} aria-labelledby="modal-title" className="m-auto w-[min(640px,100%-1.5rem)] max-h-[90dvh] border border-line bg-surface p-0 text-ink">
        {selected && (
          <div>
            <Media asset={selected.asset} alt={selected.title} available={images.includes(selected.asset)} sizes="640px" className="aspect-video" />
            <div className="p-6">
              <p className="text-sm text-gold">{labelOf(selected.category)} • {viewsOf(selected)}</p>
              <h3 id="modal-title" className="poster mt-2 text-3xl">{selected.title}</h3>
              <p className="mt-2 text-muted">{selected.summary}</p>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-sm marker:text-gold">
                {selected.details.map((d) => <li key={d}>{d}</li>)}
              </ul>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                {selected.videoUrl && (
                  <a href={selected.videoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">Regarder la vidéo</a>
                )}
                <a href="#contact" onClick={close} className={`btn ${selected.videoUrl ? "btn-line" : "btn-gold"}`}>Je veux ce format</a>
                <button type="button" onClick={close} className="btn btn-line">Fermer</button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
