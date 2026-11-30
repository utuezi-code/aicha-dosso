"use client";

import { useEffect, useRef, useState } from "react";

export const LOGO = "/logo-vitib.png";

/** Logo VITIB (public/logo-vitib.png) ; texte « VITIB Côte d'Ivoire » si le fichier manque */
export default function Logo({ className }: { className?: string }) {
  const [erreur, setErreur] = useState(false);
  const img = useRef<HTMLImageElement>(null);

  // L'image a pu échouer avant que React n'écoute onError : on vérifie au montage
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setErreur(true);
  }, []);

  return (
    <div className={`${className ?? ""}${erreur ? " logo-texte" : ""}`} aria-label="VITIB Côte d’Ivoire" role="img">
      {erreur ? (
        <div>
          <strong>VITIB</strong>
          <small>Côte d’Ivoire</small>
        </div>
      ) : (
        <img ref={img} src={LOGO} alt="" onError={() => setErreur(true)} />
      )}
    </div>
  );
}
