import { vcard } from "@/lib/profil";

export const dynamic = "force-static";

/** /contact.vcf : fiche contact à enregistrer dans le téléphone */
export function GET() {
  return new Response(vcard(), {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="Aicha-Dosso.vcf"',
    },
  });
}
