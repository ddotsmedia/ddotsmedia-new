/**
 * Email notification helper for Ddotsmedia CMS.
 *
 * Uses Resend (already in package.json — no install needed).
 * Configure via environment variables:
 *   RESEND_API_KEY=re_xxxxxxxxxxxx
 *   EMAIL_FROM="Ddotsmedia CMS <noreply@ddotsmedia.com>"
 *   EMAIL_NOTIFY_TO=admin@ddotsmedia.com
 *
 * When RESEND_API_KEY is not set, notifications are skipped (dev mode).
 * Never commit .env.local or any secrets to source control.
 */

import { Resend } from "resend";

type LeadNotificationParams = {
  type: "contact" | "quote" | "consultation";
  name: string;
  email: string;
  company?: string;
  service?: string;
  message?: string;
};

type ApplicationNotificationParams = {
  fullName: string;
  email: string;
  position: string;
};

function subjectFor(type: LeadNotificationParams["type"]): string {
  const labels: Record<LeadNotificationParams["type"], string> = {
    contact: "New Contact Enquiry",
    quote: "New Quote Request",
    consultation: "New Consultation Request",
  };
  return `[Ddotsmedia CMS] ${labels[type]}`;
}

const cmsUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

function getResend(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}

export async function sendLeadNotificationEmail(params: LeadNotificationParams): Promise<void> {
  const resend = getResend();
  if (!resend) return;

  const to = process.env.EMAIL_NOTIFY_TO;
  if (!to) return;

  const from = process.env.EMAIL_FROM ?? "Ddotsmedia CMS <noreply@ddotsmedia.com>";

  try {
    await resend.emails.send({
      from,
      to,
      subject: subjectFor(params.type),
      html: `
        <h2 style="color:#17A094">New ${params.type} from ${params.name}</h2>
        <table style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
          <tr><td style="padding:6px 12px;font-weight:bold;color:#374151">Name</td><td style="padding:6px 12px">${params.name}</td></tr>
          <tr><td style="padding:6px 12px;font-weight:bold;color:#374151">Email</td><td style="padding:6px 12px">${params.email}</td></tr>
          ${params.company ? `<tr><td style="padding:6px 12px;font-weight:bold;color:#374151">Company</td><td style="padding:6px 12px">${params.company}</td></tr>` : ""}
          ${params.service ? `<tr><td style="padding:6px 12px;font-weight:bold;color:#374151">Service</td><td style="padding:6px 12px">${params.service}</td></tr>` : ""}
          ${params.message ? `<tr><td style="padding:6px 12px;font-weight:bold;color:#374151;vertical-align:top">Message</td><td style="padding:6px 12px;white-space:pre-wrap">${params.message}</td></tr>` : ""}
        </table>
        <p style="margin-top:24px">
          <a href="${cmsUrl}/admin/collections/leads"
             style="background:#17A094;color:#fff;padding:10px 20px;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px">
            View in CMS &rarr;
          </a>
        </p>
      `,
    });
  } catch (err) {
    // Email failures must never break form submissions
    console.error("[email] Failed to send notification:", err instanceof Error ? err.message : err);
  }
}

export async function sendApplicationNotificationEmail(
  params: ApplicationNotificationParams
): Promise<void> {
  const resend = getResend();
  if (!resend) return;

  const to = process.env.EMAIL_NOTIFY_TO;
  if (!to) return;

  const from = process.env.EMAIL_FROM ?? "Ddotsmedia CMS <noreply@ddotsmedia.com>";

  try {
    await resend.emails.send({
      from,
      to,
      subject: `[Ddotsmedia CMS] New Job Application — ${params.position}`,
      html: `
        <h2 style="color:#17A094">New application for ${params.position}</h2>
        <table style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
          <tr><td style="padding:6px 12px;font-weight:bold;color:#374151">Name</td><td style="padding:6px 12px">${params.fullName}</td></tr>
          <tr><td style="padding:6px 12px;font-weight:bold;color:#374151">Email</td><td style="padding:6px 12px">${params.email}</td></tr>
          <tr><td style="padding:6px 12px;font-weight:bold;color:#374151">Position</td><td style="padding:6px 12px">${params.position}</td></tr>
        </table>
        <p style="margin-top:24px">
          <a href="${cmsUrl}/admin/collections/career-applications"
             style="background:#17A094;color:#fff;padding:10px 20px;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px">
            View Application &rarr;
          </a>
        </p>
      `,
    });
  } catch (err) {
    console.error("[email] Failed to send application notification:", err instanceof Error ? err.message : err);
  }
}

type VisitorAutoReplyParams = {
  to: string;
  name: string;
  /** Public WhatsApp link (wa.me) from SiteSettings, if configured. */
  whatsappUrl?: string | null;
};

/** Auto-reply to the visitor: what happens next, expected response time, WhatsApp option. */
export async function sendVisitorAutoReply(params: VisitorAutoReplyParams): Promise<void> {
  const resend = getResend();
  if (!resend) return;

  const from = process.env.EMAIL_FROM ?? "Ddotsmedia <noreply@ddotsmedia.com>";
  const whatsappBlock = params.whatsappUrl
    ? `<p style="margin-top:20px">Prefer a quicker chat? <a href="${params.whatsappUrl}" style="color:#17A094">Message us on WhatsApp</a>.</p>`
    : "";

  try {
    await resend.emails.send({
      from,
      to: params.to,
      subject: "We received your enquiry — Ddotsmedia",
      html: `
        <div style="font-family:sans-serif;font-size:15px;line-height:1.6;color:#1f2937">
          <p>Hi ${params.name},</p>
          <p>Thank you for getting in touch with Ddotsmedia Technologies. We have received your enquiry.</p>
          <p><strong>What happens next</strong></p>
          <ol>
            <li>A member of our team reviews your brief.</li>
            <li>We reply within two working days with questions or a proposal.</li>
            <li>If your enquiry is urgent, you can reach us directly on WhatsApp.</li>
          </ol>
          ${whatsappBlock}
          <p style="margin-top:24px;color:#6b7280;font-size:13px">This is an automated message. Please do not reply to this address.</p>
        </div>
      `,
    });
  } catch (err) {
    console.error("[email] Failed to send visitor auto-reply:", err instanceof Error ? err.message : err);
  }
}
