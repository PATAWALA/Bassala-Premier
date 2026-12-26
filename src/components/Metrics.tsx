"use client";

import { useEffect, useRef } from "react";
import { METRICS } from "@/lib/site";

// Les valeurs finales sont rendues côté serveur ; l'animation n'est qu'un bonus.
export default function Metrics() {
  const ref = useRef<HTMLDListElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-count]"));
    let frame = 0;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 1400, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        nodes.forEach((n) => (n.textContent = String(Math.round(Number(n.dataset.count) * eased))));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(root);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <dl ref={ref} className="container-x grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:grid-cols-4">
      {METRICS.map((m) => (
        <div key={m.label} className="flex flex-col-reverse border-l-2 border-gold pl-4">
          <dt className="text-sm text-muted">{m.label}</dt>
          <dd className="poster text-4xl tabular-nums md:text-5xl">
            {m.prefix}
            <span data-count={m.value}>{m.value}</span>
            {m.suffix}
          </dd>
        </div>
      ))}
    </dl>
  );
}
