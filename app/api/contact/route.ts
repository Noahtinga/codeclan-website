import { NextResponse } from "next/server";
import { crmClient } from "@/lib/crm";
import { mailConfigured, sendMail } from "@/lib/mail";
import { geldigeEmail, teVaak, veld } from "@/lib/formulier";

const ONDERWERPEN = ["Software laten bouwen", "Team as a Service", "Detachering", "Consultancy", "Werken bij Codeclan"];

/**
 * Contactformulier.
 * - Vraag over een dienst → nieuwe prospect in Sales (status "Te benaderen", bron "Website")
 * - "Werken bij Codeclan" → kandidaat (status "In behandeling")
 * Daarnaast een e-mail als SMTP is ingesteld.
 */
export async function POST(request: Request) {
  const form = await request.formData();
  if (veld(form, "website")) return NextResponse.json({ ok: true }); // spamval: echte bezoekers zien dit veld niet
  if (teVaak(request))
    return NextResponse.json({ error: "Even rustig aan: probeer het over een paar minuten opnieuw." }, { status: 429 });

  const naam = veld(form, "naam", 200);
  const bedrijf = veld(form, "bedrijf", 200);
  const email = veld(form, "email", 200);
  const bericht = veld(form, "bericht", 5000);
  const onderwerp = ONDERWERPEN.includes(veld(form, "onderwerp")) ? veld(form, "onderwerp") : ONDERWERPEN[0];

  if (!naam || !geldigeEmail(email)) {
    return NextResponse.json({ error: "Vul je naam en een geldig e-mailadres in." }, { status: 400 });
  }

  let inCrm = false;
  const crm = crmClient();
  if (crm) {
    try {
      if (onderwerp === "Werken bij Codeclan") {
        const { error } = await crm.from("kandidaten").insert({
          naam,
          functie: "Vraag over werken bij Codeclan",
          status: "In behandeling",
          opmerkingen: [
            "Via contactformulier website",
            `E-mail: ${email}`,
            bedrijf ? `Huidige werkgever: ${bedrijf}` : "",
            bericht && `\n${bericht}`,
          ]
            .filter((r) => r !== "")
            .join("\n"),
        });
        if (error) throw error;
      } else {
        const { error } = await crm.from("sales_prospects").insert({
          soort: "nieuw",
          bedrijf: bedrijf || naam,
          contactpersoon: naam,
          contactpersoon_email: email,
          contactpersonen: [{ naam, email }],
          status: "Te benaderen",
          bron: "Website",
          opmerkingen: `Aanvraag via website: ${onderwerp}${bericht ? `\n\n${bericht}` : ""}`,
        });
        if (error) throw error;
      }
      inCrm = true;
    } catch (err) {
      console.error("Contactformulier: opslaan in CRM mislukt:", err instanceof Error ? err.message : err);
    }
  }

  let gemaild = false;
  if (mailConfigured()) {
    try {
      await sendMail({
        subject: `Website: ${onderwerp} (${naam}${bedrijf ? `, ${bedrijf}` : ""})`,
        text: [
          `Onderwerp: ${onderwerp}`,
          `Naam: ${naam}`,
          `Bedrijf: ${bedrijf || "-"}`,
          `E-mail: ${email}`,
          inCrm
            ? onderwerp === "Werken bij Codeclan"
              ? "Staat in de CRM bij Kandidaten."
              : "Staat in de CRM bij Sales."
            : "",
          "",
          bericht || "(geen bericht)",
        ].join("\n"),
        replyTo: { name: naam, address: email },
      });
      gemaild = true;
    } catch (err) {
      console.error("Contactformulier: e-mail mislukt:", err instanceof Error ? err.message : err);
    }
  }

  if (!inCrm && !gemaild) {
    return NextResponse.json(
      { error: "Versturen lukt nu even niet. Mail ons gerust op info@codeclan.nl." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
