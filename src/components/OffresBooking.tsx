"use client";

import { useState } from "react";
import { OFFERS, SITE } from "@/lib/site";
import { buildMessage, whatsappUrl, type Booking } from "@/lib/whatsapp";

const EMPTY: Booking = { name: "", service: "", date: "", place: "", details: "" };
const PLACES = ["Abidjan", "Intérieur du pays", "International"];
const SERVICES = [...OFFERS.map((o) => o.name), "Autre demande"];

const ERRORS: Record<keyof Booking, string> = {
  name: "Indiquez votre nom ou votre organisation.",
  service: "Choisissez un type de prestation.",
  date: "Indiquez une date ou une période.",
  place: "Choisissez le lieu.",
  details: "Décrivez votre projet en quelques mots (10 caractères minimum).",
};

export default function OffresBooking() {
  const [form, setForm] = useState<Booking>(EMPTY);
  const [errors, setErrors] = useState<Partial<Booking>>({});
  const [message, setMessage] = useState("");
  const [copyState, setCopyState] = useState("");

  const update = (key: keyof Booking, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
    // Le récapitulatif n'est plus à jour : on le retire.
    setMessage("");
    setCopyState("");
  };

  const selectOffer = (name: string) => {
    update("service", name);
    document.getElementById("contact")?.scrollIntoView();
    document.getElementById("name")?.focus({ preventScroll: true });
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found: Partial<Booking> = {};
    (Object.keys(ERRORS) as (keyof Booking)[]).forEach((key) => {
      const min = key === "details" ? 10 : key === "name" ? 2 : 1;
      if (form[key].trim().length < min) found[key] = ERRORS[key];
    });
    setErrors(found);

    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    const text = buildMessage(form);
    setMessage(text);
    setCopyState("");
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopyState("Message copié.");
    } catch {
      setCopyState("Copie impossible : sélectionnez le texte ci-dessus.");
    }
  };

  const a11y = (key: keyof Booking) => ({
    id: key,
    name: key,
    value: form[key],
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
    className: "field",
  });

  const field = (key: keyof Booking, label: string, control: React.ReactNode) => (
    <div>
      <label htmlFor={key} className="mb-2 block text-sm font-semibold">{label}</label>
      {control}
      {errors[key] && <p id={`${key}-error`} role="alert" className="mt-1 text-sm text-rec">{errors[key]}</p>}
    </div>
  );

  return (
    <>
      <section id="offres" className="bg-paper py-16 text-cinema md:py-24">
        <div className="container-x">
          <h2 className="poster text-4xl md:text-6xl">Offres pro</h2>
          <p className="mt-3 text-lg text-cinema/75">Chaque prestation est ajustée à votre objectif. Tarif sur devis.</p>
          <ul className="mt-10 border-t-2 border-cinema">
            {OFFERS.map((o) => (
              <li key={o.id} className="grid gap-4 border-b border-cinema/25 py-8 lg:grid-cols-[1.2fr_1fr_auto] lg:items-center lg:gap-10">
                <div>
                  <h3 className="poster text-2xl md:text-3xl">{o.name}</h3>
                  <p className="mt-2 max-w-md text-cinema/75">{o.pitch}</p>
                </div>
                <ul className="space-y-1 font-medium">
                  {o.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <button type="button" onClick={() => selectOffer(o.name)} className="btn btn-dark">
                  Sélectionner cette offre
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="py-16 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="poster text-4xl md:text-6xl">Parlons de votre projet</h2>
            <p className="mt-4 max-w-sm text-muted">Remplissez le formulaire : votre message s&apos;ouvre dans WhatsApp, prêt à envoyer.</p>
            <p className="mt-8 text-sm text-muted">Vous préférez appeler ?</p>
            <a href={SITE.phoneHref} className="poster inline-block py-2 text-3xl text-gold">{SITE.phoneDisplay}</a>
          </div>

          <form onSubmit={submit} noValidate className="space-y-6">
            {field("name", "Nom / Entreprise ou organisation", <input {...a11y("name")} onChange={(e) => update("name", e.target.value)} autoComplete="organization" />)}
            {field("service", "Type de prestation", (
              <select {...a11y("service")} onChange={(e) => update("service", e.target.value)}>
                <option value="">Choisir…</option>
                {SERVICES.map((s) => <option key={s}>{s}</option>)}
              </select>
            ))}
            <div className="grid gap-5 sm:grid-cols-2">
              {field("date", "Date ou période souhaitée", <input {...a11y("date")} onChange={(e) => update("date", e.target.value)} placeholder="Ex. : mi-février 2027" />)}
              {field("place", "Lieu", (
                <select {...a11y("place")} onChange={(e) => update("place", e.target.value)}>
                  <option value="">Choisir…</option>
                  {PLACES.map((p) => <option key={p}>{p}</option>)}
                </select>
              ))}
            </div>
            {field("details", "Détails du projet", <textarea {...a11y("details")} onChange={(e) => update("details", e.target.value)} rows={5} />)}
            <button type="submit" className="btn btn-gold w-full">Envoyer sur WhatsApp</button>

            {message && (
              <div className="border-l-4 border-gold pl-4">
                <p className="text-sm font-semibold">Récapitulatif</p>
                <pre className="mt-2 whitespace-pre-wrap break-words font-sans text-sm text-muted">{message}</pre>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="btn btn-gold text-sm">Ouvrir WhatsApp</a>
                  <button type="button" onClick={copy} className="btn btn-line text-sm">Copier le message</button>
                </div>
                <p role="status" className="mt-2 text-sm text-gold">{copyState}</p>
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
