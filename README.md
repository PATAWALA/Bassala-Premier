# Bassala Premier — site officiel

Next.js 16, TypeScript, Tailwind CSS 4.

    npm install
    npm run dev      # http://localhost:3000
    npm run build

## Personnaliser

- Textes, liens, réalisations, offres : `src/lib/site.ts`
- Photos : `public/assets/img/` (voir `README-ASSETS.md`)
- Couleurs : bloc `@theme` de `src/app/globals.css`

## Avant la mise en ligne

- [ ] Accord de Bassala Premier sur les textes et les chiffres d'audience
- [ ] Remplacer les 6 réalisations et leurs vues (illustratives) par de vraies vidéos
- [ ] Ajouter les photos et `og-cover.jpg`
- [ ] Définir `NEXT_PUBLIC_SITE_URL` avec le domaine final
- [ ] Ajouter le Media Kit PDF
- [ ] Compléter l'hébergeur dans les mentions légales
