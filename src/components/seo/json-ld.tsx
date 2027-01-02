import type { PublicSiteSettings } from "@/lib/site-settings";
import { AREAS_SERVED, LEGAL_NAME, OFFICE_EMIRATE, SERVICES_OFFERED, SITE_NAME, SITE_URL } from "@/lib/seo";

/** Renders one JSON-LD block. `<` is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** Site-wide Organization + ProfessionalService + WebSite graph. Only CMS-confirmed contact details are included. */
export function OrganizationJsonLd({ settings }: { settings: PublicSiteSettings | null }) {
  const c = settings?.contact ?? {};
  const social = settings?.social ?? {};
  const sameAs = Object.values(social).filter((u): u is string => typeof u === "string" && u.startsWith("http"));
  const phone = c.phone || c.whatsapp || undefined;
  const address = {
    "@type": "PostalAddress",
    addressCountry: "AE",
    addressLocality: OFFICE_EMIRATE,
    addressRegion: OFFICE_EMIRATE,
    ...(c.addressLine1 ? { streetAddress: [c.addressLine1, c.addressLine2].filter(Boolean).join(", ") } : {}),
  };
  const orgId = `${SITE_URL}/#organization`;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": ["Organization", "ProfessionalService"],
            "@id": orgId,
            name: SITE_NAME,
            legalName: LEGAL_NAME,
            alternateName: ["Ddotsmedia Technologies", LEGAL_NAME],
            slogan: "Web, app and software development in the UAE",
            url: SITE_URL,
            logo: `${SITE_URL}/logo-mark.svg`,
            image: `${SITE_URL}/og-default.png`,
            description:
              "Ddotsmedia Technologies is a UAE technology company building websites, mobile apps, e-commerce stores, ERP and CRM systems and custom software for businesses.",
            email: c.email || "info@ddotsmedia.com",
            ...(phone ? { telephone: phone } : {}),
            address,
            areaServed: AREAS_SERVED.map((name) => ({ "@type": "Place", name })),
            knowsAbout: SERVICES_OFFERED,
            ...(sameAs.length ? { sameAs } : {}),
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Technology services",
              itemListElement: SERVICES_OFFERED.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
            },
          },
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: SITE_URL,
            name: SITE_NAME,
            inLanguage: "en-AE",
            publisher: { "@id": orgId },
          },
        ],
      }}
    />
  );
}
