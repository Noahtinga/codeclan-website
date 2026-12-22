import { NextResponse } from "next/server";
import { crmClient } from "@/lib/crm";
import { mailConfigured, sendMail, type MailAttachment } from "@/lib/mail";
import { geldigeEmail, teVaak, veld } from "@/lib/formulier";

// Vercel neemt verzoeken tot 4,5 MB aan; het cv moet daar ruim onder blijven
const MAX_CV = 4 * 1024 * 1024;
const CV_TYPES = /\.(pdf|docx?)$/i;

/** Sollicitatie → kandidaat in de CRM (status "In behandeling") met cv, plus e-mail als SMTP is ingesteld */
export async function POST(request: Request) {
  const form = await request.formData();
  if (veld(form, "website")) return NextResponse.json({ ok: true }); // spamval
  if (teVaak(request))
    return NextResponse.json({ error: "Even rustig aan: probeer het over een paar minuten opnieuw." }, { status: 429 });

  const naam = veld(form, "naam", 200);
  const telefoon = veld(form, "telefoon", 50);
  const email = veld(form, "email", 200);
  const linkedin = veld(form, "linkedin", 300);
  const motivatie = veld(form, "motivatie", 5000);
  const vacature = veld(form, "vacature", 200) || "Open sollicitatie";
  const cv = form.get("cv");
  const cvFile = cv instanceof File && cv.size > 0 ? cv : null;

  if (!naam || !telefoon || !geldigeEmail(email)) {
    return NextResponse.json({ error: "Vul je naam, telefoonnummer en een geldig e-mailadres in." }, { status: 400 });
  }
  if (!cvFile) return NextResponse.json({ error: "Voeg je cv toe (pdf of Word)." }, { status: 400 });
  if (!CV_TYPES.test(cvFile.name))
    return NextResponse.json({ error: "Je cv moet een pdf- of Word-bestand zijn." }, { status: 400 });
  if (cvFile.size > MAX_CV) return NextResponse.json({ error: "Je cv is te groot (maximaal 4 MB)." }, { status: 400 });
  const cvBytes = Buffer.from(await cvFile.arrayBuffer());

  let inCrm = false;
  const crm = crmClient();
  if (crm) {
    try {
      const { data, error } = await crm
        .from("kandidaten")
        .insert({
          naam,
          functie: vacature,
          status: "In behandeling",
          opmerkingen: [
            "Sollicitatie via website",
            `E-mail: ${email}`,
            `Telefoon: ${telefoon}`,
            linkedin && `LinkedIn: ${linkedin}`,
            motivatie && `\nWaarom Codeclan:\n${motivatie}`,
          ]
            .filter(Boolean)
            .join("\n"),
        })
        .select("id")
        .single();
      if (error) throw error;
      inCrm = true;
      // Zelfde plek en vorm als een cv dat in de CRM wordt geüpload
      const pad = `${data.id}/${Date.now()}-${cvFile.name.replace(/[^\w.\-]+/g, "_")}`;
      const up = await crm.storage
        .from("cvs")
        .upload(pad, cvBytes, { contentType: cvFile.type || "application/octet-stream" });
      if (up.error) throw up.error;
      const cvUrl = crm.storage.from("cvs").getPublicUrl(pad).data.publicUrl;
      await crm.from("kandidaten").update({ cv_url: cvUrl }).eq("id", data.id);
    } catch (err) {
      console.error("Sollicitatie: opslaan in CRM mislukt:", err instanceof Error ? err.message : err);
    }
  }

  let gemaild = false;
  if (mailConfigured()) {
    const bijlage: MailAttachment = {
      name: cvFile.name,
      contentType: cvFile.type || "application/octet-stream",
      content: cvBytes,
    };
    try {
      await sendMail({
        subject: `Sollicitatie: ${vacature} (${naam})`,
        text: [
          `Vacature: ${vacature}`,
          `Naam: ${naam}`,
          `E-mail: ${email}`,
          `Telefoon: ${telefoon}`,
          `LinkedIn: ${linkedin || "-"}`,
          inCrm ? "Staat in de CRM bij Kandidaten." : "",
          "",
          "Waarom Codeclan:",
          motivatie || "-",
        ].join("\n"),
        replyTo: { name: naam, address: email },
        attachments: [bijlage],
      });
      gemaild = true;
    } catch (err) {
      console.error("Sollicitatie: e-mail mislukt:", err instanceof Error ? err.message : err);
    }
  }

  if (!inCrm && !gemaild) {
    return NextResponse.json(
      { error: "Versturen lukt nu even niet. Mail je cv gerust naar info@codeclan.nl." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
