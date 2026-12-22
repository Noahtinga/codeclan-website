import "server-only";
import nodemailer from "nodemailer";

// Optionele e-mailmelding bij een nieuw formulier, via SMTP.
// Voor Google Workspace: SMTP_USER = het volledige adres, SMTP_PASSWORD = een
// app-wachtwoord van dat account. CONTACT_TO is optioneel (standaard SMTP_USER).

export type MailAttachment = { name: string; contentType: string; content: Buffer };

export const mailConfigured = () => !!process.env.SMTP_USER && !!process.env.SMTP_PASSWORD;

export async function sendMail({
  subject,
  text,
  replyTo,
  attachments = [],
}: {
  subject: string;
  text: string;
  replyTo?: { name: string; address: string };
  attachments?: MailAttachment[];
}) {
  const user = process.env.SMTP_USER!;
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: true,
    auth: { user, pass: process.env.SMTP_PASSWORD },
  });
  await transport.sendMail({
    from: `"Codeclan website" <${user}>`,
    to: process.env.CONTACT_TO || user,
    subject,
    text,
    replyTo: replyTo ? `"${replyTo.name}" <${replyTo.address}>` : undefined,
    attachments: attachments.map((a) => ({ filename: a.name, contentType: a.contentType, content: a.content })),
  });
}
