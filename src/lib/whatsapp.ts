import { SITE } from "./site";

export type Booking = {
  name: string;
  service: string;
  date: string;
  place: string;
  details: string;
};

export function buildMessage(b: Booking): string {
  return [
    `Bonjour ${SITE.name}, je souhaite collaborer avec vous.`,
    "",
    `*Nom / Organisation :* ${b.name.trim()}`,
    `*Prestation :* ${b.service}`,
    `*Date ou période :* ${b.date.trim()}`,
    `*Lieu :* ${b.place}`,
    "",
    "*Détails du projet :*",
    b.details.trim(),
  ].join("\n");
}

export const whatsappUrl = (message: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
