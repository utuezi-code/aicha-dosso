"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import qrcode from "qrcode-generator";
import { LOGO } from "./Logo";

type Props = {
  nom: string;
  poste: string;
  entreprise: string;
  photo: string;
  titre: string;
  texte: string;
};

/** Construit le QR code (niveau H : il reste lisible malgré la photo au centre) */
function creerQr(url: string) {
  const qr = qrcode(0, "H");
  qr.addData(url);
  qr.make();
  return qr;
}

/**
 * Bouton « Partager » du haut : ouvre une carte avec un grand QR code à faire scanner,
 * et les boutons Envoyer le lien / Copier / Télécharger le QR code.
 */
export default function ShareSheet({ nom, poste, entreprise, photo, titre, texte }: Props) {
  const [ouvert, setOuvert] = useState(false);
  const [url, setUrl] = useState("");
  const [svg, setSvg] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const boutonFermer = useRef<HTMLButtonElement>(null);
  const boutonOuvrir = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const u = window.location.origin + "/";
    setUrl(u);
    setSvg(creerQr(u).createSvgTag({ cellSize: 4, margin: 0, scalable: true }));
  }, []);

  const fermer = useCallback(() => {
    setOuvert(false);
    boutonOuvrir.current?.focus();
  }, []);

  // Échap pour fermer, page bloquée derrière la carte
  useEffect(() => {
    if (!ouvert) return;
    const surTouche = (e: KeyboardEvent) => e.key === "Escape" && fermer();
    document.addEventListener("keydown", surTouche);
    document.body.style.overflow = "hidden";
    boutonFermer.current?.focus();
    return () => {
      document.removeEventListener("keydown", surTouche);
      document.body.style.overflow = "";
    };
  }, [ouvert, fermer]);

  function afficher(m: string) {
    setMessage(m);
    setTimeout(() => setMessage(null), 2200);
  }

  async function envoyer() {
    if (navigator.share) {
      try {
        await navigator.share({ title: titre, text: texte, url });
      } catch {
        /* partage annulé */
      }
      return;
    }
    copier();
  }

  async function copier() {
    try {
      await navigator.clipboard.writeText(url);
      afficher("Lien copié");
    } catch {
      afficher(url);
    }
  }

  /** Image PNG de la carte (QR code + nom), à garder dans la galerie ou imprimer */
  async function telecharger() {
    const qr = creerQr(url);
    const n = qr.getModuleCount();
    const W = 900;
    const marge = 120;
    const cell = Math.floor((W - marge * 2) / n);
    const taille = cell * n;
    const x0 = (W - taille) / 2;
    const y0 = 110;
    const H = y0 + taille + 250;

    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#E8502A";
    ctx.fillRect(0, 0, W, 14);

    ctx.fillStyle = "#0B1F45";
    for (let r = 0; r < n; r++) for (let col = 0; col < n; col++) if (qr.isDark(r, col)) ctx.fillRect(x0 + col * cell, y0 + r * cell, cell, cell);

    // Photo ronde au centre du QR code
    try {
      const img = new Image();
      img.src = photo;
      await img.decode();
      const d = Math.round(taille * 0.22);
      const cx = W / 2;
      const cy = y0 + taille / 2;
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(cx, cy, d / 2 + 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, d / 2, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(img, cx - d / 2, cy - d / 2, d, d);
      ctx.restore();
      ctx.strokeStyle = "#E8502A";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(cx, cy, d / 2, 0, Math.PI * 2);
      ctx.stroke();
    } catch {
      /* sans photo, le QR code reste valable */
    }

    await document.fonts?.ready;
    ctx.textAlign = "center";
    ctx.fillStyle = "#5F6B80";
    ctx.font = "500 30px Poppins, sans-serif";
    ctx.fillText("Scannez pour ouvrir ma carte", W / 2, 72);
    ctx.fillStyle = "#0B1F45";
    ctx.font = "700 50px Poppins, sans-serif";
    ctx.fillText(nom, W / 2, y0 + taille + 90);
    ctx.fillStyle = "#1B2333";
    ctx.font = "italic 400 30px Poppins, sans-serif";
    ctx.fillText(poste, W / 2, y0 + taille + 140);
    // Logo VITIB en bas (texte si le fichier du logo est absent)
    try {
      const logo = new Image();
      logo.src = LOGO;
      await logo.decode();
      const h = 64;
      const w = (logo.naturalWidth / logo.naturalHeight) * h;
      ctx.drawImage(logo, W / 2 - w / 2, y0 + taille + 160, w, h);
    } catch {
      ctx.fillStyle = "#E8502A";
      ctx.font = "600 30px Poppins, sans-serif";
      ctx.fillText(entreprise, W / 2, y0 + taille + 186);
    }

    const lien = document.createElement("a");
    lien.download = "QR-Aicha-Dosso.png";
    lien.href = c.toDataURL("image/png");
    lien.click();
  }

  return (
    <>
      <button ref={boutonOuvrir} type="button" className="share-top" onClick={() => setOuvert(true)} aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" />
          <path d="m16 6-4-4-4 4" />
          <path d="M12 2v13" />
        </svg>
        <span>Partager</span>
      </button>

      {ouvert && (
        <div className="sheet-fond" onClick={fermer}>
          <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-titre" onClick={(e) => e.stopPropagation()}>
            <button ref={boutonFermer} type="button" className="sheet-x" onClick={fermer} aria-label="Fermer">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            <div className="sheet-tete">
              <img src={photo} alt="" width={56} height={56} />
              <div>
                <strong id="sheet-titre">{nom}</strong>
                <span>{poste}</span>
                <b>{entreprise}</b>
              </div>
            </div>

            <div className="sheet-qr">
              <div className="sheet-qr-code" aria-label="QR code de la carte" dangerouslySetInnerHTML={{ __html: svg }} />
              <img className="sheet-qr-photo" src={photo} alt="" />
            </div>
            <p className="sheet-aide">Faites scanner ce code pour ouvrir ma carte</p>
            <p className="sheet-url">{url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</p>

            <button type="button" className="sheet-principal" onClick={envoyer}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
              Envoyer le lien
            </button>
            <div className="sheet-actions">
              <button type="button" onClick={copier}>
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                Copier le lien
              </button>
              <button type="button" onClick={telecharger}>
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                Télécharger
              </button>
            </div>
            <img className="sheet-logo" src={LOGO} alt="VITIB Côte d’Ivoire" onError={(e) => (e.currentTarget.style.display = "none")} />
          </div>
        </div>
      )}

      <div className={`toast${message ? " show" : ""}`} role="status" aria-live="polite">
        {message}
      </div>
    </>
  );
}
