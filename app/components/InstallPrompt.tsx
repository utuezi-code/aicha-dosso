"use client";

import { useEffect, useState } from "react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const CLE = "carte-install-masque";

/**
 * Bandeau « Installer » :
 * - Android / Chrome : bouton qui ouvre la fenêtre d'installation du navigateur
 * - iPhone / Safari : explication (Partager → Sur l'écran d'accueil)
 * Rien ne s'affiche si la carte est déjà installée ou si le bandeau a été fermé.
 */
export default function InstallPrompt() {
  const [evenement, setEvenement] = useState<BeforeInstallPromptEvent | null>(null);
  const [ios, setIos] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const installee =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    let masque = false;
    try {
      masque = localStorage.getItem(CLE) === "1";
    } catch {
      /* stockage indisponible */
    }
    if (installee || masque) return;

    const estIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (estIos) {
      setIos(true);
      const t = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(t);
    }

    const surPrompt = (e: Event) => {
      e.preventDefault();
      setEvenement(e as BeforeInstallPromptEvent);
      setVisible(true);
    };
    const surInstalle = () => setVisible(false);
    window.addEventListener("beforeinstallprompt", surPrompt);
    window.addEventListener("appinstalled", surInstalle);
    return () => {
      window.removeEventListener("beforeinstallprompt", surPrompt);
      window.removeEventListener("appinstalled", surInstalle);
    };
  }, []);

  function fermer() {
    setVisible(false);
    try {
      localStorage.setItem(CLE, "1");
    } catch {
      /* stockage indisponible */
    }
  }

  async function installer() {
    if (!evenement) return;
    await evenement.prompt();
    await evenement.userChoice.catch(() => null);
    setEvenement(null);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="install" role="dialog" aria-label="Installer la carte">
      <img src="/icons/icon-192.png" alt="" width={44} height={44} />
      <div className="install-txt">
        <strong>Installer la carte</strong>
        {ios ? (
          <span>
            Touchez <b>Partager</b>{" "}
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v13" />
            </svg>{" "}
            puis <b>Sur l’écran d’accueil</b>
          </span>
        ) : (
          <span>Gardez-la sur votre écran d’accueil</span>
        )}
      </div>
      {!ios && (
        <button type="button" className="install-ok" onClick={installer}>
          Installer
        </button>
      )}
      <button type="button" className="install-x" onClick={fermer} aria-label="Fermer">
        ×
      </button>
    </div>
  );
}
