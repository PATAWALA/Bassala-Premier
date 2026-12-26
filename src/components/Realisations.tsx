"use client";

import { useRef, useState } from "react";
import { CATEGORIES, PROJECTS, type CategoryId, type Project } from "@/lib/site";
import Media from "./Media";
import SectionTitle from "./SectionTitle";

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
    <section id="realisations" className="border-y border-line bg-surface/40 py-16 md:py-24">
      <div className="container-x">
        <SectionTitle eyebrow="Réalisations & formats" title="Des formats qui se regardent jusqu'au bout" />

        <div role="group" aria-label="Filtrer les réalisations" className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)} className="btn btn-ghost text-sm aria-pressed:border-gold aria-pressed:bg-gold aria-pressed:text-cinema">
              {c.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="sr-only">{visible.length} réalisations affichées</p>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <li key={p.asset} className="card flex flex-col overflow-hidden">
              <div className="relative">
                {/* REMPLACER PAR : public/assets/img/projet-N.jpg */}
                <Media asset={p.asset} alt={p.title} available={images.includes(p.asset)} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px" className="aspect-[4/3]" />
                <span className="glass absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold">{labelOf(p.category)}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="font-mono text-xs text-gold">▶ {viewsOf(p)}</p>
                <h3 className="mt-2 font-display text-lg font-bold">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{p.summary}</p>
                <button type="button" onClick={() => open(p)} aria-haspopup="dialog" className="btn btn-ghost mt-4 text-sm">
                  Voir le détail
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Modale native : gère le focus et la touche Échap */}
      <dialog ref={dialog} onClose={() => setSelected(null)} onClick={(e) => e.target === dialog.current && close()} aria-labelledby="modal-title" className="m-auto w-[min(640px,100%-1.5rem)] max-h-[90dvh] rounded-2xl border border-line bg-surface p-0 text-ink">
        {selected && (
          <div>
            <Media asset={selected.asset} alt={selected.title} available={images.includes(selected.asset)} sizes="640px" className="aspect-video" />
            <div className="p-6">
              <p className="font-mono text-xs text-gold">{labelOf(selected.category)} • {viewsOf(selected)}</p>
              <h3 id="modal-title" className="mt-2 font-display text-2xl font-bold">{selected.title}</h3>
              <p className="mt-2 text-muted">{selected.summary}</p>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-sm marker:text-gold">
                {selected.details.map((d) => <li key={d}>{d}</li>)}
              </ul>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                {selected.videoUrl && (
                  <a href={selected.videoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">Regarder la vidéo</a>
                )}
                <a href="#contact" onClick={close} className={`btn ${selected.videoUrl ? "btn-ghost" : "btn-gold"}`}>Je veux ce format</a>
                <button type="button" onClick={close} className="btn btn-ghost">Fermer</button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
