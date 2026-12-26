"use client";

import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Lien actif selon la section visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    NAV.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const bar = "absolute left-0 h-0.5 w-6 rounded bg-ink transition-all duration-300";

  return (
    <header className="glass sticky top-0 z-40 border-x-0 border-t-0">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <a href="#accueil" onClick={() => setOpen(false)} className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight">
          BASSALA
          <span className="rounded-md bg-gold px-1.5 py-0.5 text-[0.65rem] tracking-widest text-cinema">PREMIER</span>
        </a>

        <nav aria-label="Navigation principale" className="hidden gap-6 text-sm lg:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} aria-current={active === item.href ? "location" : undefined} className="text-muted transition-colors hover:text-ink aria-[current]:text-gold">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contact" className="btn btn-gold hidden text-sm sm:inline-flex">Réserver / Collaborer</a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} className="flex h-12 w-12 items-center justify-center lg:hidden">
            <span className="relative block h-4 w-6">
              <span className={`${bar} ${open ? "top-[7px] rotate-45" : "top-0"}`} />
              <span className={`${bar} top-[7px] ${open ? "opacity-0" : ""}`} />
              <span className={`${bar} ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Navigation mobile" className="container-x flex max-h-[calc(100dvh-4rem)] flex-col overflow-y-auto pb-5 lg:hidden">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-line py-4 font-display text-lg font-bold">
              {item.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="btn btn-gold mt-4">Réserver / Collaborer</a>
        </nav>
      )}
    </header>
  );
}
