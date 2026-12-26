"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

export default function Footer() {
  const [notice, setNotice] = useState(false);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(false), 5000);
    return () => clearTimeout(timer);
  }, [notice]);

  const link = "inline-flex min-h-11 items-center hover:text-gold";

  return (
    <footer className="border-t border-line bg-surface py-12">
      <div className="container-x grid gap-8 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-extrabold">BASSALA <span className="text-gold">PREMIER</span></p>
          <p className="mt-2 text-sm text-muted">{SITE.person} • Média digital terrain<br />{SITE.city}</p>
        </div>
        <ul className="text-sm">
          <li><a className={link} href={SITE.facebook.url} target="_blank" rel="noopener noreferrer">Facebook {SITE.facebook.handle}</a></li>
          <li><a className={link} href={SITE.tiktok.url} target="_blank" rel="noopener noreferrer">TikTok {SITE.tiktok.handle}</a></li>
          <li><a className={link} href={SITE.phoneHref}>{SITE.phoneDisplay}</a></li>
        </ul>
        <div>
          {SITE.mediaKit ? (
            <a href={SITE.mediaKit} download className="btn btn-ghost text-sm">Télécharger le Media Kit (PDF)</a>
          ) : (
            <button type="button" onClick={() => setNotice(true)} className="btn btn-ghost text-sm">Télécharger le Media Kit (PDF)</button>
          )}
        </div>
      </div>
      <div className="container-x mt-10 border-t border-line pt-6 text-xs text-muted">
        <p>© 2026 {SITE.name}. Tous droits réservés.</p>
        <p className="mt-1">Certaines photos sont des illustrations libres de droit (StockSnap, Wikimedia Commons). Poteries : <a className="underline" href="https://commons.wikimedia.org/wiki/File:Tajines_in_a_pottery_shop_in_Morocco.jpg" target="_blank" rel="noopener noreferrer">{"Jafri Ali"}</a>, CC BY-SA 4.0, image recadrée.</p>
        <details className="mt-2">
          <summary className="cursor-pointer py-2">Mentions légales</summary>
          <p>Éditeur : {SITE.person} ({SITE.name}), {SITE.city}. Contact : {SITE.phoneDisplay}. Hébergeur : à compléter avant la mise en ligne. Le formulaire n&apos;enregistre aucune donnée sur ce site : les informations saisies sont transmises par WhatsApp.</p>
        </details>
      </div>
      <div role="status" className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-sm">
        {notice && <p className="glass rounded-xl px-4 py-3 text-sm">Le Media Kit arrive bientôt. Demandez-le sur WhatsApp au {SITE.phoneDisplay}.</p>}
      </div>
    </footer>
  );
}
