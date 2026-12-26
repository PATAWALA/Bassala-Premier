import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { availableImages } from "@/lib/assets";
import { SITE } from "@/lib/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

const title = "Bassala Premier — Média digital terrain & showbiz à Abidjan";
const description =
  "Reporter VIP, reportages de marque et animation à Abidjan. Réservez Bassala Premier (Bassala Traoré) pour votre événement ou votre entreprise.";
const ogImages = availableImages().includes("og-cover.jpg")
  ? [{ url: "/assets/img/og-cover.jpg", width: 1200, height: 630, alt: SITE.name }]
  : undefined;

export const metadata: Metadata = {
  // Définir NEXT_PUBLIC_SITE_URL avec le domaine final avant la mise en ligne.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title,
  description,
  keywords: ["Bassala Premier", "Bassala Traoré", "influenceur Abidjan", "reporter VIP", "showbiz Côte d'Ivoire"],
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: SITE.name, locale: "fr_CI", type: "website", images: ogImages },
  twitter: { card: ogImages ? "summary_large_image" : "summary", title, description, images: ogImages },
};

export const viewport: Viewport = { themeColor: "#090b0e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${jakarta.variable}`} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
