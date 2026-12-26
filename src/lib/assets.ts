import { existsSync } from "node:fs";
import path from "node:path";

export const IMAGE_FILES = [
  "hero-bassala.png",
  "hero-bassala.jpg",
  "about-tournage.jpg",
  "marque.jpg",
  "projet-1.jpg",
  "projet-2.jpg",
  "projet-3.jpg",
  "projet-4.jpg",
  "projet-5.jpg",
  "projet-6.jpg",
  "og-cover.jpg",
];

// Liste les images réellement déposées dans public/assets/img/.
// Côté serveur uniquement : évite toute URL cassée.
export function availableImages(): string[] {
  return IMAGE_FILES.filter((file) =>
    existsSync(path.join(process.cwd(), "public", "assets", "img", file)),
  );
}
