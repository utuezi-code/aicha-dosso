import type { Metadata, Viewport } from "next";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/400-italic.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "./globals.css";
import { nomComplet, profil } from "@/lib/profil";
import RegisterSW from "./components/RegisterSW";

// Adresse publique du site : définie automatiquement sur Vercel, ou via NEXT_PUBLIC_SITE_URL
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

const titre = `${nomComplet} · ${profil.entreprise}`;
const description = `${profil.poste} chez ${profil.entreprise}, ${profil.ville}. Appeler, écrire ou enregistrer le contact en un geste.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: titre,
  description,
  applicationName: nomComplet,
  appleWebApp: { capable: true, title: nomComplet, statusBarStyle: "black-translucent" },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
  openGraph: {
    type: "profile",
    title: `${nomComplet} · ${profil.poste}`,
    description,
    images: [{ url: profil.photo, width: 600, height: 600, alt: nomComplet }],
    locale: "fr_FR",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0B1F45",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        {children}
        <RegisterSW />
      </body>
    </html>
  );
}
