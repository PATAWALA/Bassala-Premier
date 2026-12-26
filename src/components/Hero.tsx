import Image from "next/image";
import Media from "./Media";
import Metrics from "./Metrics";

export default function Hero({ images }: { images: string[] }) {
  const cutout = images.includes("hero-bassala.png");

  return (
    <section id="accueil">
      <div className="overflow-hidden bg-gold text-cinema">
        <div className="container-x grid gap-8 pt-10 md:grid-cols-2 md:pt-12">
          <div className="self-center md:pb-12">
            <p className="font-bold">Média &amp; showbiz, Abidjan</p>
            <h1 className="poster mt-4 text-5xl sm:text-6xl lg:text-7xl">
              Au cœur de l&apos;événement. <span className="text-paper">La voix du terrain.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg font-medium">
              Plus d&apos;un million d&apos;abonnés cumulés. Faites parler de votre événement ou de votre commerce avec un ton vrai.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#contact" className="btn btn-dark">Lancer une collaboration</a>
              <a href="#realisations" className="btn btn-line">Découvrir les formats</a>
            </div>
          </div>

          {/* Photo détourée : public/assets/img/hero-bassala.png (sinon hero-bassala.jpg) */}
          <div data-asset={cutout ? "hero-bassala.png" : "hero-bassala.jpg"} className="relative mx-auto aspect-[4/5] w-full max-w-lg self-end">
            <p aria-hidden className="poster absolute inset-x-0 top-[4%] text-center text-[clamp(6rem,27vw,11rem)] leading-none text-paper">Premier</p>
            {cutout ? (
              <Image src="/assets/img/hero-bassala.png" alt="Bassala Premier" fill sizes="(max-width: 768px) 100vw, 512px" preload className="object-contain object-bottom" />
            ) : (
              <Media asset="hero-bassala.jpg" alt="Bassala Premier" available={images.includes("hero-bassala.jpg")} sizes="(max-width: 768px) 100vw, 512px" priority className="h-full" />
            )}
          </div>
        </div>
      </div>
      <Metrics />
    </section>
  );
}
