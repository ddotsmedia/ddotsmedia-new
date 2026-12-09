import type { Metadata } from "next";
import { CORE_KEYWORDS, LEGAL_NAME, OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import { OrganizationJsonLd } from "@/components/seo/json-ld";
import { Header } from "@/components/navigation/header";
import { Footer } from "@/components/layout/footer";
import { getSiteSettings } from "@/lib/site-settings";
import { WhatsAppChat } from "@/components/analytics/whatsapp-chat";
import { AnalyticsConsent } from "@/components/analytics/analytics-consent";
import { siteConfig } from "@/config/site";
import { Manrope, JetBrains_Mono, Noto_Kufi_Arabic } from "next/font/google";
import "../globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-manrope",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

const notoKufiArabic = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  display: "swap",
  preload: false,
  variable: "--font-noto-kufi-arabic",
});

// Footer reads CMS-managed social links; refresh the static shell every 5 minutes.
export const revalidate = 300;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Web & Software Development Company in UAE | Ddotsmedia",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Ddotsmedia builds websites, mobile apps, e-commerce stores, ERP & CRM systems and custom software for businesses in Abu Dhabi, Dubai and across the UAE.",
  keywords: CORE_KEYWORDS,
  applicationName: SITE_NAME,
  category: "technology",
  authors: [{ name: LEGAL_NAME, url: SITE_URL }],
  verification: { other: { "business-profile-verification": "ldmj9XM9uW7wuStQ8ZIhvumvF6BjSZmd4AwG1nZVgQs" } },
  creator: LEGAL_NAME,
  publisher: LEGAL_NAME,
  formatDetection: { telephone: false, email: false, address: false },
  alternates: { canonical: "/", languages: { "en-AE": "/", "x-default": "/" } },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: "/",
    siteName: SITE_NAME,
    title: "Web & Software Development Company in UAE | Ddotsmedia",
    description:
      "Websites, mobile apps, e-commerce, ERP & CRM and custom software for businesses in Abu Dhabi, Dubai and across the UAE.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    creator: siteConfig.twitterHandle,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default async function WebsiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  const whatsapp = settings?.contact?.whatsapp || siteConfig.whatsapp;
  const contact = {
    phone: settings?.contact?.phone || siteConfig.phone,
    whatsapp,
    email: settings?.contact?.email || siteConfig.email,
  };
  return (
    <html lang="en" suppressHydrationWarning className={`${manrope.variable} ${jetbrainsMono.variable} ${notoKufiArabic.variable}`}>
      <body className="antialiased bg-ink">
        <OrganizationJsonLd settings={settings} />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header contact={contact} />
        <main id="main-content" tabIndex={-1} className="flex flex-col min-h-screen">
          {children}
        </main>
        <Footer />
        {whatsapp && <WhatsAppChat number={whatsapp} />}
        <AnalyticsConsent gaId={settings?.analytics?.gtagId} clarityId={settings?.analytics?.clarityId} />
      </body>
    </html>
  );
}
