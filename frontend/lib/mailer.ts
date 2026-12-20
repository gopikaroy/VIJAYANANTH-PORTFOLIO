import nodemailer from "nodemailer";
import { Resend } from "resend";

export interface OutgoingContactMessage {
  name: string;
  email: string;
  message: string;
  ip: string;
  submittedAt: string;
}

export interface DeliveryResult {
  delivered: boolean;
  provider: "resend" | "smtp" | "console";
  id?: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildHtml(payload: OutgoingContactMessage): string {
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeMessage = escapeHtml(payload.message).replaceAll("\n", "<br />");

  return `
    <div style="background:#050505;color:#ffffff;font-family:Inter,Arial,sans-serif;padding:32px;">
      <div style="max-width:600px;margin:0 auto;border:1px solid rgba(225,6,0,0.45);border-radius:16px;padding:28px;background:#0d0909;">
        <p style="font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#ff2a2a;margin:0 0 8px;">New MEP Portfolio Enquiry</p>
        <h1 style="font-size:24px;margin:0 0 20px;color:#ffffff;">${safeName}</h1>
        <p style="margin:0 0 10px;color:#a3a3a3;font-size:14px;"><strong style="color:#fff;">Reply-To:</strong> ${safeEmail}</p>
        <div style="margin-top:20px;padding:18px;border-radius:12px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);line-height:1.65;font-size:15px;color:#f5f5f5;">
          ${safeMessage}
        </div>
        <p style="margin:20px 0 0;font-size:12px;color:#737373;">
          Submitted at ${escapeHtml(payload.submittedAt)} · IP ${escapeHtml(payload.ip)}
        </p>
      </div>
    </div>
  `;
}

function buildText(payload: OutgoingContactMessage): string {
  return [
    "New MEP Portfolio Enquiry",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Submitted: ${payload.submittedAt}`,
    "",
    payload.message,
  ].join("\n");
}

export async function sendContactEmail(payload: OutgoingContactMessage): Promise<DeliveryResult> {
  const to = process.env.CONTACT_TO_EMAIL || "hello@vijayanand-mep.com";
  const from = process.env.CONTACT_FROM_EMAIL || "Vijayanand MEP Portfolio <onboarding@resend.dev>";
  const subject = `New MEP Portfolio Message from ${payload.name}`;
  const html = buildHtml(payload);
  const text = buildText(payload);

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const resend = new Resend(resendApiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: payload.email,
      subject,
      html,
      text,
    });
    if (error) {
      throw new Error(`Resend delivery failed: ${error.message}`);
    }
    return { delivered: true, provider: "resend", id: data?.id };
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (smtpHost && smtpUser && smtpPass) {
    const port = Number(process.env.SMTP_PORT) || 587;
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port,
      secure: process.env.SMTP_SECURE === "true" || port === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });
    const info = await transporter.sendMail({
      from,
      to,
      replyTo: payload.email,
      subject,
      html,
      text,
    });
    return { delivered: true, provider: "smtp", id: info.messageId };
  }

  // Safe local fallback when neither email provider is configured yet.
  console.info("[contact:mock-delivery]", {
    to,
    name: payload.name,
    email: payload.email,
    preview: payload.message.slice(0, 140),
    submittedAt: payload.submittedAt,
  });

  return { delivered: true, provider: "console" };
}
