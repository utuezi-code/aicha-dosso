import type { MetadataRoute } from "next";
import { nomComplet, profil } from "@/lib/profil";

/** Manifeste PWA : c'est lui qui rend la carte installable sur l'écran d'accueil */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: `${nomComplet} · ${profil.entreprise}`,
    short_name: nomComplet,
    description: `${profil.poste} chez ${profil.entreprise}`,
    lang: "fr",
    dir: "ltr",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#0B1F45",
    theme_color: "#0B1F45",
    categories: ["business", "productivity"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
