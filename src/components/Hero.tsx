import Image from "next/image";
import Media from "./Media";
import Metrics from "./Metrics";

export default function Hero({ images }: { images: string[] }) {
  return (
    <section id="accueil" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -top-40 right-0 h-[28rem] w-[28rem] rounded-full bg-gold/15 blur-[120px]" />
      <div className="container-x relative grid items-center gap-10 py-10 md:grid-cols-[1.15fr_1fr] md:py-20">
        <div>
          <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-widest">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-rec" />
              <span className="relative h-2 w-2 rounded-full bg-rec" />
            </span>
            ABIDJAN • MÉDIA &amp; SHOWBIZ VIP
          </p>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Au cœur de l&apos;événement. <span className="text-gold">La voix du terrain.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Marques et organisateurs : faites vivre votre événement ou votre activité à une communauté de plus d&apos;un million d&apos;abonnés cumulés, avec un ton vrai qui donne envie de venir, d&apos;appeler et d&apos;acheter.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn btn-gold">Lancer une collaboration</a>
            <a href="#realisations" className="btn btn-ghost">Découvrir les formats</a>
          </div>
        </div>

        {/* Photo détourée (fond transparent) : public/assets/img/hero-bassala.png
            Sinon, moniteur caméra avec public/assets/img/hero-bassala.jpg */}
        {images.includes("hero-bassala.png") ? (
          <div data-asset="hero-bassala.png" className="relative mx-auto aspect-[4/5] w-full max-w-md self-end">
            <div aria-hidden className="absolute inset-x-6 bottom-6 top-1/4 rounded-full bg-gold/20 blur-[90px]" />
            <Image src="/assets/img/hero-bassala.png" alt="Bassala Premier" fill sizes="(max-width: 768px) 100vw, 450px" preload className="object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_82%,transparent)]" />
          </div>
        ) : (
        <figure className="card mx-auto w-full max-w-md p-3">
          <div className="flex items-center justify-between px-1 pb-3 font-mono text-xs">
            <span className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-rec" />REC</span>
            <span className="text-gold">4K 60FPS</span>
          </div>
          <div className="relative">
            <Media asset="hero-bassala.jpg" alt="Bassala Premier en tournage" available={images.includes("hero-bassala.jpg")} sizes="(max-width: 768px) 100vw, 450px" priority className="aspect-[4/5] rounded-xl" />
            <div aria-hidden className="pointer-events-none absolute inset-3">
              {["left-0 top-0 border-l-2 border-t-2", "right-0 top-0 border-r-2 border-t-2", "bottom-0 left-0 border-b-2 border-l-2", "bottom-0 right-0 border-b-2 border-r-2"].map((pos) => (
                <span key={pos} className={`absolute h-6 w-6 border-ink/70 ${pos}`} />
              ))}
            </div>
          </div>
          <figcaption className="px-1 pt-3 font-mono text-xs text-muted">BASSALA PREMIER • ABIDJAN, CI</figcaption>
        </figure>
        )}
      </div>

      <div className="container-x relative pb-12">
        <Metrics />
      </div>
    </section>
  );
}
