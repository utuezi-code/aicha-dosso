# Carte de visite numérique : Aïcha Dosso (VITIB)

Application web **Next.js installable sur le téléphone** (PWA). Quiconque ouvre le lien
voit le profil et peut appeler, écrire sur WhatsApp, envoyer un e-mail, enregistrer le
contact, ou **partager la carte** (bouton « Partager » en haut).

## Ce que fait l'application
- **Bouton Partager en haut** : ouvre une carte avec un grand QR code à faire scanner, et les boutons
  *Envoyer le lien* (menu de partage du téléphone), *Copier le lien* et *Télécharger* (image PNG du QR code).
- **Installable** : sur Android, un bandeau « Installer » apparaît ; sur iPhone, il explique
  *Partager → Sur l'écran d'accueil*. La carte s'ouvre alors en plein écran, avec la photo comme icône.
- **Fonctionne hors ligne** une fois ouverte (service worker `public/sw.js`).
- **Enregistrer le contact** : `/contact.vcf`, générée à partir des infos du profil.
- **QR code** de la page, calculé automatiquement pour l'adresse du site.
- **Aperçu du lien** (WhatsApp, LinkedIn…) avec la photo, le nom et le poste.

## Modifier les infos
Tout est dans **`lib/profil.ts`** (nom, poste, téléphones, e-mail, « À propos »…).
La page, la fiche contact et l'application installée se mettent à jour ensemble.

Logo VITIB : déposer le fichier **`public/logo-vitib.png`** (fond transparent de préférence).
Tant qu'il manque, le texte « VITIB Côte d'Ivoire » s'affiche à sa place.

Changer la photo : remplacer `public/photo.jpg` (carrée, 600×600), puis `npm run icons`
pour refaire les icônes de l'application.

## Lancer en local
```bash
npm install
npm run dev        # http://localhost:3000
```

## Mettre en ligne sur Vercel (gratuit)
1. Vercel → *Add New Project* → importer le dépôt `aicha-dosso`.
2. *Deploy* (Vercel reconnaît Next.js tout seul). L'adresse obtenue est le lien à partager (on peut y brancher un nom de domaine).

L'adresse publique est détectée automatiquement sur Vercel. Ailleurs, définir
`NEXT_PUBLIC_SITE_URL=https://votre-domaine` pour les aperçus de lien.

## Fichiers
| Fichier | Rôle |
|---|---|
| `lib/profil.ts` | Toutes les informations de la carte |
| `app/page.tsx` | La page de profil |
| `app/globals.css` | Le design |
| `app/components/ShareSheet.tsx` | Bouton Partager du haut et carte avec QR code |
| `app/components/Logo.tsx` | Logo VITIB (avec texte de secours) |
| `app/components/ShareButton.tsx` | Bouton « Envoyer le lien » du bas de page |
| `app/components/InstallPrompt.tsx` | Bandeau « Installer la carte » |
| `app/manifest.ts` | Manifeste PWA (rend l'application installable) |
| `app/contact.vcf/route.ts` | Fiche contact téléchargeable |
| `public/sw.js` | Service worker (ouverture hors ligne) |
| `scripts/generate-icons.mjs` | Génère les icônes depuis la photo |
