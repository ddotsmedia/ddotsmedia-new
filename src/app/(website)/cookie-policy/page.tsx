import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Cookie Policy | Ddotsmedia Technologies LLC" },
  robots: { index: false, follow: true },
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <section className="pt-36 pb-20 bg-white">
      <div className="container max-w-3xl prose prose-slate">
        <h1>Cookie Policy</h1>
        <p className="lead">Last updated: November 2026</p>
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 not-prose mb-8">
          <strong>Draft:</strong> Review and finalise before launch.
        </div>
        <h2>What are cookies?</h2>
        <p>Cookies are small text files placed on your device when you visit a website. They help the site work properly and provide information about how it is used.</p>
        <h2>Cookies we use</h2>
        <h3>Essential cookies</h3>
        <p>These are required for the website to function and cannot be switched off. They include session tokens for the CMS and security measures.</p>
        <h3>Analytics cookies</h3>
        <p>With your consent, we use Google Analytics 4 to understand how visitors interact with our website. This data is anonymised and aggregated. No personal data is transmitted to Google without your consent.</p>
        <h2>Managing cookies</h2>
        <p>You can withdraw consent for analytics cookies at any time by clearing your browser&apos;s cookies or using your browser settings. Essential cookies cannot be disabled without affecting site functionality.</p>
        <h2>Contact</h2>
        <p>Questions about our use of cookies? Contact us at <a href="mailto:info@ddotsmedia.com">info@ddotsmedia.com</a> or +971 50 937 9212.</p>
      </div>
    </section>
  );
}
