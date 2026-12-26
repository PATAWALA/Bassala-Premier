import Media from "./Media";

const POINTS = [
  { title: "Accès VIP et coulisses", text: "Au premier rang des concerts au Stade Félix Houphouët-Boigny, des galas et des soirées d'artistes : Fally Ipupa, Le Molare, Kerozen, Le Magnific." },
  { title: "De l'attention aux clients", text: "On montre le produit, on explique, et on dit clairement où et comment acheter." },
  { title: "Tourné, monté, publié vite", text: "Tournage léger, montage dynamique, diffusion tant que l'événement est encore dans les conversations." },
  { title: "Un ton vrai", text: "Une façon de parler qui touche directement le public ivoirien et africain, à Abidjan comme dans la diaspora." },
];

export default function Univers({ images }: { images: string[] }) {
  return (
    <section id="univers" className="bg-paper py-16 text-cinema md:py-24">
      <div className="container-x">
        <h2 className="poster max-w-3xl text-4xl md:text-6xl">Plus qu&apos;un créateur : un média sur le terrain</h2>

        <div className="mt-10 grid gap-4 md:grid-cols-[2fr_1fr] md:items-end">
          <Media asset="about-tournage.jpg" alt="Tournage sur le terrain" available={images.includes("about-tournage.jpg")} sizes="(max-width: 768px) 100vw, 780px" className="aspect-[16/10]" />
          <Media asset="marque.jpg" alt="Étal d'une boutique" available={images.includes("marque.jpg")} sizes="(max-width: 768px) 100vw, 390px" className="aspect-[4/3] md:aspect-[4/5]" />
        </div>

        <ul id="savoir-faire" className="mt-12 border-t-2 border-cinema">
          {POINTS.map((p) => (
            <li key={p.title} className="grid gap-2 border-b border-cinema/25 py-6 md:grid-cols-2 md:gap-10">
              <h3 className="poster text-2xl md:text-3xl">{p.title}</h3>
              <p className="max-w-lg text-lg text-cinema/75">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
