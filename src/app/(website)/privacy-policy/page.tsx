import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | Ddotsmedia Technologies LLC" },
  description: "How Ddotsmedia Technologies collects, uses and protects your personal data.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="pt-36 pb-20 bg-white">
      <div className="container max-w-3xl prose prose-slate">
        <h1>Privacy Policy</h1>
        <p className="lead">Last updated: November 2026</p>

        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 not-prose mb-8">
          <strong>Draft:</strong> This privacy policy is a template and must be reviewed and finalised by Ddotsmedia Technologies LLC and, where required, a qualified legal adviser before the website goes live.
        </div>

        <h2>Who we are</h2>
        <p>
          Ddotsmedia Technologies LLC (&quot;Ddotsmedia&quot;, &quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is a technology company registered in the UAE. This privacy policy explains how we collect and handle personal data when you use our website or enquire about our services.
        </p>

        <h2>What data we collect</h2>
        <p>When you submit a contact form, quote request or consultation booking, we collect:</p>
        <ul>
          <li>Your name and email address</li>
          <li>Your phone number (if provided)</li>
          <li>Your company name (if provided)</li>
          <li>The content of your message or enquiry</li>
          <li>Your IP address (for security and abuse prevention)</li>
        </ul>

        <h2>How we use your data</h2>
        <p>We use the data you provide solely to:</p>
        <ul>
          <li>Respond to your enquiry or consultation request</li>
          <li>Prepare proposals and quotations you have requested</li>
          <li>Manage our client relationships</li>
          <li>Comply with legal obligations</li>
        </ul>
        <p>We do not sell, rent or share your personal data with third parties for marketing purposes.</p>

        <h2>Data retention</h2>
        <p>We retain enquiry data for as long as is necessary to process your enquiry and, where a business relationship follows, for as long as the law or our contractual obligations require.</p>

        <h2>Your rights</h2>
        <p>You have the right to request access to, correction of, or deletion of your personal data. To exercise these rights, please contact us at [privacy contact email — to be added].</p>

        <h2>Cookies</h2>
        <p>We use essential cookies to operate this website. Analytics cookies are only set with your consent. See our <a href="/cookie-policy">Cookie Policy</a> for details.</p>

        <h2>Contact</h2>
        <p>For privacy-related queries, please contact us at <a href="mailto:info@ddotsmedia.com">info@ddotsmedia.com</a> or +971 50 937 9212.</p>
      </div>
    </section>
  );
}
