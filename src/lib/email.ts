/**
 * Email notification helper for Ddotsmedia CMS.
 *
 * Uses nodemailer. Install it first:
 *   npm install nodemailer
 *   npm install --save-dev @types/nodemailer
 *
 * Then configure via .env.local:
 *   EMAIL_HOST=smtp.example.com
 *   EMAIL_PORT=465
 *   EMAIL_SECURE=true
 *   EMAIL_USER=no-reply@ddotsmedia.ae
 *   EMAIL_PASS=<smtp-password>
 *   EMAIL_FROM="Ddotsmedia CMS <no-reply@ddotsmedia.ae>"
 *   EMAIL_NOTIFY_TO=admin@ddotsmedia.ae
 *
 * When EMAIL_HOST is not set, notifications are skipped (dev mode).
 * Never commit .env.local or any secrets to source control.
 */

type MailOptions = {
  from: string;
  to: string;
  subject: string;
  html: string;
};

type Transporter = {
  sendMail: (opts: MailOptions) => Promise<unknown>;
};

function getTransporter(): Transporter | null {
  const host = process.env.EMAIL_HOST;
  if (!host) return null;

  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports, @typescript-eslint/no-var-requires
    const nm = require("nodemailer") as {
      createTransport: (opts: object) => Transporter;
    };
    return nm.createTransport({
      host,
      port: Number(process.env.EMAIL_PORT ?? 465),
      secure: process.env.EMAIL_SECURE !== "false",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  } catch {
    console.warn("[email] nodemailer not installed — run: npm install nodemailer");
    return null;
  }
}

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

export async function sendLeadNotificationEmail(params: LeadNotificationParams): Promise<void> {
  const transporter = getTransporter();
  if (!transporter) return;

  const to = process.env.EMAIL_NOTIFY_TO ?? process.env.EMAIL_USER;
  if (!to) return;

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM ?? `"Ddotsmedia CMS" <${process.env.EMAIL_USER}>`,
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
  const transporter = getTransporter();
  if (!transporter) return;

  const to = process.env.EMAIL_NOTIFY_TO ?? process.env.EMAIL_USER;
  if (!to) return;

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM ?? `"Ddotsmedia CMS" <${process.env.EMAIL_USER}>`,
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
