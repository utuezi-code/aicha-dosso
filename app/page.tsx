import { nomComplet, profil } from "@/lib/profil";
import ShareButton from "./components/ShareButton";
import ShareSheet from "./components/ShareSheet";
import Logo from "./components/Logo";
import QrCode from "./components/QrCode";
import InstallPrompt from "./components/InstallPrompt";

const Icone = {
  tel: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.3A11.8 11.8 0 0 0 1.7 17.7L0 24l6.4-1.7A11.8 11.8 0 0 0 23.8 12c0-3.2-1.2-6.1-3.4-8.5z" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  ),
  web: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  lieu: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  ajout: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M19 8v6M22 11h-6" />
    </svg>
  ),
  fleche: (
    <svg className="go" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  ),
};

const externe = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Page() {
  const [tel1] = profil.telephones;
  const titrePartage = `${nomComplet} · ${profil.entreprise}`;
  const textePartage = `Carte de visite de ${nomComplet}, ${profil.poste} chez ${profil.entreprise}`;
  const whatsapp = `https://wa.me/${profil.whatsapp}?text=${encodeURIComponent(`Bonjour ${profil.prenom}, `)}`;
  const siteAffiche = profil.site.replace(/^https?:\/\//, "");

  const coordonnees = [
    ...profil.telephones.map((t) => ({ href: `tel:${t.numero}`, icone: Icone.tel, valeur: t.affiche, libelle: t.libelle, ext: false })),
    { href: `mailto:${profil.email}`, icone: Icone.mail, valeur: profil.email, libelle: "E-mail professionnel", ext: false },
    {
      href: profil.carte,
      icone: Icone.lieu,
      valeur: `${profil.adresse.ligne} ${profil.adresse.ville}`,
      libelle: `${profil.adresse.pays} · Voir sur la carte`,
      ext: true,
    },
    { href: profil.site, icone: Icone.web, valeur: siteAffiche, libelle: "Site web", ext: true },
  ];

  return (
    <main className="card">
      {/* Couverture + barre du haut */}
      <header className="cover">
        <div className="topbar">
          <div className="tag">
            <b>{profil.entreprise}</b> · {profil.ville}
          </div>
          <ShareSheet
            nom={nomComplet}
            poste={profil.poste}
            entreprise={`${profil.entreprise} · ${profil.pays}`}
            photo={profil.photo}
            titre={titrePartage}
            texte={textePartage}
          />
        </div>
        <svg className="wave" viewBox="0 0 440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 52 C 110 10, 230 96, 440 30 L440 90 L0 90 Z" fill="#FBE3D9" />
          <path d="M0 66 C 120 30, 250 104, 440 50 L440 90 L0 90 Z" fill="#FFFFFF" />
        </svg>
      </header>

      <div className="avatar">
        <img src={profil.photo} alt={`Photo de ${nomComplet}`} width={600} height={600} />
      </div>
      <Logo className="logo" />

      {/* Identité */}
      <div className="identity">
        <h1>{nomComplet}</h1>
        <div className="role">
          <p className="title">{profil.poste}</p>
          <p className="org">
            chez <b>{profil.entreprise}</b> · {profil.pays}
          </p>
        </div>
      </div>

      {/* Actions rapides */}
      <nav className="quick" aria-label="Contacter">
        <a href={`tel:${tel1.numero}`}>
          <span className="ic">{Icone.tel}</span>Appeler
        </a>
        <a href={whatsapp} {...externe}>
          <span className="ic">{Icone.whatsapp}</span>WhatsApp
        </a>
        <a href={`mailto:${profil.email}`}>
          <span className="ic">{Icone.mail}</span>E-mail
        </a>
        <a href={profil.site} {...externe}>
          <span className="ic">{Icone.web}</span>Site web
        </a>
      </nav>

      <a className="save" href="/contact.vcf" download="Aicha-Dosso.vcf">
        {Icone.ajout}
        Enregistrer le contact
      </a>

      {/* À propos */}
      <section className="block">
        <h2>À propos</h2>
        <p className="about">{profil.aPropos}</p>
        <div className="chips">
          {profil.competences.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      </section>

      {/* Coordonnées */}
      <section className="block">
        <h2>Coordonnées</h2>
        <ul className="contacts">
          {coordonnees.map((c) => (
            <li key={c.href}>
              <a href={c.href} {...(c.ext ? externe : {})}>
                <span className="ring">{c.icone}</span>
                <span className="txt">
                  <span className="val">{c.valeur}</span>
                  <span className="lbl">{c.libelle}</span>
                </span>
                {Icone.fleche}
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Partage par QR code */}
      <div className="share">
        <QrCode />
        <div>
          <h3>Partager ma carte</h3>
          <p>Faites scanner le code ou envoyez le lien pour retrouver ce profil à tout moment.</p>
          <ShareButton className="share-btn" titre={titrePartage} texte={textePartage} libelle="Envoyer le lien" />
        </div>
      </div>

      <footer>
        © {new Date().getFullYear()} {nomComplet} · <b>{profil.entreprise}</b> {profil.pays}
      </footer>

      <InstallPrompt />
    </main>
  );
}
