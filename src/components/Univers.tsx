import Media from "./Media";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

const BLOCKS = [
  { tag: "Force de frappe commerciale", title: "De l'attention aux clients", text: "Des reportages pensés pour les marques : on montre le produit, on explique, et on dit clairement où et comment acheter.", span: "md:col-span-2", image: "marque.jpg" },
  { tag: "Captation mobile & réactivité", title: "Tourné, monté, publié vite", text: "Tournage léger, montage dynamique et diffusion tant que l'événement est encore dans les conversations.", span: "md:col-span-2" },
  { tag: "Ancrage populaire authentique", title: "Un ton vrai", text: "Une façon de parler qui touche directement le public ivoirien et africain, à Abidjan comme dans la diaspora.", span: "md:col-span-4" },
];

export default function Univers({ images }: { images: string[] }) {
  return (
    <section id="univers" className="py-16 md:py-24">
      <div className="container-x">
        <SectionTitle eyebrow="L'ADN & l'approche production" title="Plus qu'un créateur : un média mobile sur le terrain" intro="Showbiz, affaires et vie de quartier, filmés de l'intérieur." />
        <div id="savoir-faire" className="grid gap-4 md:grid-cols-6">
          {/* REMPLACER PAR : public/assets/img/about-tournage.jpg */}
          <Reveal className="md:col-span-4">
            <article className="card h-full overflow-hidden">
              <Media asset="about-tournage.jpg" alt="Tournage en coulisses" available={images.includes("about-tournage.jpg")} sizes="(max-width: 768px) 100vw, 780px" className="aspect-[16/10] md:aspect-[16/8]" />
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-gold">Accès VIP &amp; coulisses</p>
                <h3 className="mt-2 font-display text-2xl font-bold">Au premier rang, au plus près des têtes d&apos;affiche</h3>
                <p className="mt-2 text-muted">Concerts au Stade Félix Houphouët-Boigny, galas et soirées d&apos;artistes : Fally Ipupa, Le Molare, Kerozen, Le Magnific.</p>
              </div>
            </article>
          </Reveal>
          {BLOCKS.map((b) => (
            <Reveal key={b.tag} className={b.span}>
              <article className="card flex h-full flex-col overflow-hidden transition-colors hover:border-gold/40">
                {/* REMPLACER PAR : public/assets/img/marque.jpg */}
                {b.image && (
                  <Media asset={b.image} alt="Étal d'une boutique" available={images.includes(b.image)} sizes="(max-width: 768px) 100vw, 390px" className="aspect-[16/10] md:aspect-auto md:min-h-48 md:flex-1" />
                )}
                <div className="mt-auto p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-gold">{b.tag}</p>
                <h3 className="mt-2 font-display text-2xl font-bold">{b.title}</h3>
                <p className="mt-2 text-muted">{b.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
