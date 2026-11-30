/**
 * Toutes les informations de la carte sont ici.
 * La page, la fiche contact (.vcf) et l'application installée lisent ce fichier :
 * une modification ici met tout à jour.
 */
export const profil = {
  prenom: "Aïcha",
  nom: "Dosso",
  initiales: "AD",
  poste: "Conseillère en stratégie et partenariats",
  entreprise: "VITIB",
  pays: "Côte d’Ivoire",
  ville: "Grand-Bassam",
  photo: "/photo.jpg",

  telephones: [
    { libelle: "Mobile", affiche: "+225 07 77 07 07 11", numero: "+2250777070711" },
    { libelle: "Mobile 2", affiche: "+225 05 04 57 57 39", numero: "+2250504575739" },
  ],
  /** Numéro utilisé par le bouton WhatsApp (format international sans « + ») */
  whatsapp: "2250777070711",
  email: "aicha.dosso@vitib.ci",
  site: "https://www.vitib.ci",
  adresse: { ligne: "BP 605", ville: "Grand-Bassam", pays: "Côte d’Ivoire" },
  carte: "https://www.google.com/maps/search/?api=1&query=VITIB+Grand-Bassam+C%C3%B4te+d%27Ivoire",

  aPropos:
    "Conseillère en stratégie et partenariats au sein de VITIB, la zone franche de la " +
    "biotechnologie et des TIC de Grand-Bassam, j’accompagne les entreprises, investisseurs " +
    "et institutions qui souhaitent s’implanter et se développer en Côte d’Ivoire. Mon rôle : " +
    "identifier les bonnes opportunités, construire des partenariats durables et faire grandir " +
    "les projets qui créent de la valeur.",
  competences: ["Stratégie", "Partenariats", "Développement d’affaires", "Investissement"],
} as const;

export const nomComplet = `${profil.prenom} ${profil.nom}`;

/** Fiche contact au format vCard 3.0 */
export function vcard(): string {
  const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,");
  const lignes = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${esc(profil.nom)};${esc(profil.prenom)};;;`,
    `FN:${esc(nomComplet)}`,
    `ORG:${esc(profil.entreprise)}`,
    `TITLE:${esc(profil.poste)}`,
    ...profil.telephones.map((t) => `TEL;TYPE=CELL,VOICE:${t.numero}`),
    `EMAIL;TYPE=INTERNET,WORK:${profil.email}`,
    `ADR;TYPE=WORK:;;${esc(profil.adresse.ligne)};${esc(profil.adresse.ville)};;;${esc(profil.adresse.pays)}`,
    `URL:${profil.site}`,
    "END:VCARD",
  ];
  return lignes.join("\r\n") + "\r\n";
}
