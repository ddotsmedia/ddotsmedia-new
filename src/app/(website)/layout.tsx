import type { Metadata } from "next";
import { Header } from "@/components/navigation/header";
import { Footer } from "@/components/layout/footer";
import { getSiteSettings } from "@/lib/site-settings";
import { WhatsAppButton } from "@/components/analytics/whatsapp-button";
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
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Technology Partner for UAE Businesses`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "software development UAE",
    "web development Abu Dhabi",
    "IT solutions UAE",
    "digital transformation UAE",
    "mobile app development UAE",
    "ERP software UAE",
    "Ddotsmedia Technologies",
  ],
  authors: [{ name: siteConfig.fullName }],
  creator: siteConfig.fullName,
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Technology Partner for UAE Businesses`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    creator: siteConfig.twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large" },
  },
};

export default async function WebsiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  const whatsapp = settings?.contact?.whatsapp ?? "";
  return (
    <html lang="en" suppressHydrationWarning className={`${manrope.variable} ${jetbrainsMono.variable} ${notoKufiArabic.variable}`}>
      <body className="antialiased bg-ink">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="flex flex-col min-h-screen">
          {children}
        </main>
        <Footer />
        {whatsapp && <WhatsAppButton number={whatsapp} />}
        <AnalyticsConsent gaId={settings?.analytics?.gtagId} clarityId={settings?.analytics?.clarityId} />
      </body>
    </html>
  );
}
