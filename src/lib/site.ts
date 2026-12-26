// Toutes les informations modifiables du site sont centralisées ici.

export const SITE = {
  name: "Bassala Premier",
  person: "Bassala Traoré",
  city: "Abidjan, Côte d'Ivoire",
  phoneDisplay: "+225 07 08 88 70 01",
  phoneHref: "tel:+2250708887001",
  whatsapp: "2250708887001",
  facebook: { handle: "@Bassalatraore225", url: "https://www.facebook.com/Bassalatraore225" },
  tiktok: { handle: "@bassalapremier", url: "https://www.tiktok.com/@bassalapremier" },
  // Déposer le PDF dans public/assets/ puis renseigner "/assets/media-kit.pdf".
  mediaKit: null as string | null,
};

export const NAV = [
  { href: "#univers", label: "L'Univers" },
  { href: "#savoir-faire", label: "Savoir-Faire" },
  { href: "#realisations", label: "Réalisations" },
  { href: "#offres", label: "Offres Pro" },
  { href: "#contact", label: "Contact" },
];

export const METRICS = [
  { prefix: "+", value: 638, suffix: "K", label: "Abonnés Facebook" },
  { prefix: "~", value: 400, suffix: "K", label: "Abonnés TikTok" },
  { prefix: "", value: 600, suffix: "K+", label: "Vues records" },
  { prefix: "", value: 100, suffix: "%", label: "Immersion terrain" },
];

export const CATEGORIES = [
  { id: "tout", label: "Tout" },
  { id: "vip", label: "Coulisses VIP" },
  { id: "business", label: "Business & Marques" },
  { id: "terrain", label: "Terrain & Humour" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export type Project = {
  asset: string;
  category: Exclude<CategoryId, "tout">;
  title: string;
  views: string;
  summary: string;
  details: string[];
  // Lien de la vidéo réelle (TikTok / Facebook). Tant qu'il est vide,
  // la carte est affichée comme un exemple de format.
  videoUrl?: string;
};

// ATTENTION : projets et chiffres de vues ILLUSTRATIFS.
// Les remplacer par de vraies publications avant la mise en ligne.
export const PROJECTS: Project[] = [
  {
    asset: "projet-1.jpg",
    category: "vip",
    title: "Coulisses concert au Stade Félicia",
    views: "600K",
    summary: "L'arrivée des artistes, la tension avant la scène et la foule vue de l'intérieur.",
    details: ["Teasing avant le concert", "Captation backstage", "Montage vertical publié à chaud"],
  },
  {
    asset: "projet-2.jpg",
    category: "business",
    title: "Reportage immersion immobilier à Abidjan",
    views: "420K",
    summary: "Visite de chantier et de logements témoins, racontée avec les mots du terrain.",
    details: ["Visite filmée du programme", "Interview du promoteur", "Appel à l'action WhatsApp"],
  },
  {
    asset: "projet-3.jpg",
    category: "vip",
    title: "Gala VIP showbiz",
    views: "480K",
    summary: "Tapis rouge, invités de marque et moments forts de la soirée.",
    details: ["Interviews express", "Résumé de la soirée", "Diffusion Facebook et TikTok"],
  },
  {
    asset: "projet-4.jpg",
    category: "terrain",
    title: "Défi urbain à Marcory",
    views: "510K",
    summary: "Le quartier joue le jeu : défis, réactions spontanées et bonne humeur.",
    details: ["Micro-trottoir", "Défi filmé avec le public", "Intégration possible d'un sponsor"],
  },
  {
    asset: "projet-5.jpg",
    category: "business",
    title: "Lancement d'une marque automobile",
    views: "350K",
    summary: "Découverte des véhicules, essai face caméra et ambiance du showroom.",
    details: ["Présentation des modèles", "Essai commenté", "Renvoi vers la concession"],
  },
  {
    asset: "projet-6.jpg",
    category: "terrain",
    title: "Interview backstage",
    views: "400K",
    summary: "Un échange direct et sans filtre, juste avant de monter sur scène.",
    details: ["Questions préparées avec l'équipe", "Format court", "Extraits pour les réseaux"],
  },
];

export const OFFERS = [
  {
    id: "evenement",
    name: "Pack Couverture Événementielle VIP",
    pitch: "Pour les concerts, galas et soirées qui doivent faire parler avant, pendant et après.",
    features: ["Teasing avant l'événement", "Présence sur place", "Reportage coulisses", "Diffusion multi-plateformes"],
    featured: false,
  },
  {
    id: "marque",
    name: "Pack Visibilité & Reportage Marque",
    pitch: "Pour les entreprises et commerces qui veulent transformer les vues en clients.",
    features: ["Immersion dans votre entreprise ou commerce", "Storytelling authentique", "Appel à l'action direct", "Publication sur les réseaux de Bassala Premier"],
    featured: true,
  },
  {
    id: "animation",
    name: "Animation & Apparition Officielle",
    pitch: "Pour donner un visage et une voix à votre rendez-vous.",
    features: ["Maître de cérémonie", "Lancement de produit", "Représentation officielle", "Interaction avec le public"],
    featured: false,
  },
];
