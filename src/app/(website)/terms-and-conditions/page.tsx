import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Terms & Conditions | Ddotsmedia Technologies LLC" },
  robots: { index: false, follow: true },
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <section className="pt-36 pb-20 bg-white">
      <div className="container max-w-3xl prose prose-slate">
        <h1>Terms and Conditions</h1>
        <p className="lead">Last updated: November 2026</p>
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 not-prose mb-8">
          <strong>Draft:</strong> These terms must be reviewed and finalised by Ddotsmedia Technologies LLC and appropriate legal counsel before the website goes live.
        </div>
        <p>
          By accessing or using the Ddotsmedia Technologies LLC website (&quot;Site&quot;), you agree to be bound by these terms and conditions. If you do not agree, please do not use the Site.
        </p>
        <h2>Use of the Site</h2>
        <p>This Site is provided for general information about Ddotsmedia Technologies LLC and its services. You may not use this Site for any unlawful purpose or in any way that could damage, disable or impair it.</p>
        <h2>Intellectual property</h2>
        <p>All content on this Site — including text, graphics, logos and software — is the property of Ddotsmedia Technologies LLC or its content suppliers and is protected by applicable UAE and international intellectual property laws.</p>
        <h2>Disclaimer</h2>
        <p>Information on this Site is provided in good faith and for general information purposes only. We make no warranty as to the accuracy, completeness or suitability of any information.</p>
        <h2>Governing law</h2>
        <p>These terms are governed by the laws of the United Arab Emirates. Any disputes will be subject to the exclusive jurisdiction of the courts of the UAE.</p>
        <h2>Contact</h2>
        <p>For any questions about these terms, please contact us at <a href="mailto:info@ddotsmedia.com">info@ddotsmedia.com</a> or +971 50 937 9212.</p>
      </div>
    </section>
  );
}
