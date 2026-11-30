"use client";

import { useState } from "react";

type Props = { titre: string; texte: string; className?: string; libelle?: string };

/** Partage le lien de la carte (menu de partage du téléphone, sinon copie du lien) */
export default function ShareButton({ titre, texte, className, libelle = "Partager" }: Props) {
  const [message, setMessage] = useState<string | null>(null);

  function afficher(m: string) {
    setMessage(m);
    setTimeout(() => setMessage(null), 2200);
  }

  async function partager() {
    const url = window.location.origin + "/";
    if (navigator.share) {
      try {
        await navigator.share({ title: titre, text: texte, url });
      } catch {
        /* partage annulé */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      afficher("Lien copié");
    } catch {
      afficher(url);
    }
  }

  return (
    <>
      <button type="button" className={className} onClick={partager} aria-label="Partager la carte">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" />
          <path d="m16 6-4-4-4 4" />
          <path d="M12 2v13" />
        </svg>
        <span>{libelle}</span>
      </button>
      <div className={`toast${message ? " show" : ""}`} role="status" aria-live="polite">
        {message}
      </div>
    </>
  );
}
