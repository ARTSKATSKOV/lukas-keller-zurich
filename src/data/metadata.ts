import { CURRENCY, programs } from "@/data/programs";

export const DEFAULT_SITE_URL = "http://localhost:5173";

export const SITE_METADATA = {
  brandName: "Keller Atelier",
  siteName: "Keller Atelier · Walensee — Private Performance Sanctuary",
  author: "Lukas Keller",
  locale: "en_CH",
  themeColor: "#0a0d13",
  title: "Keller Atelier · Walensee — Cliffside Performance Sanctuary & Training Systems",
  description:
    "An interactive 3D architectural sanctuary perched above Lake Walensee, Switzerland. Private training residencies, 1:1 performance advisory, and self-guided strength systems by Lukas Keller.",
  ogTitle: "Keller Atelier · Walensee — Carved Into Dark Slate",
  ogDescription:
    "Explore the Shou Sugi Ban cliffside performance sanctuary above Lake Walensee in interactive 3D.",
  ogImagePath: "/og-image.png",
  ogImageAlt:
    "Keller Atelier cliffside Shou Sugi Ban performance sanctuary above Lake Walensee at Blue Hour",
  ogImageWidth: "1200",
  ogImageHeight: "630",
} as const;

export function resolveSiteUrl(rawUrl?: string): string {
  const envUrl =
    typeof import.meta !== "undefined" && import.meta.env
      ? (import.meta.env["VITE_SITE_URL"] as string | undefined)
      : undefined;
  const candidate = (rawUrl ?? envUrl ?? "").trim();
  const base = candidate.length > 0 ? candidate : DEFAULT_SITE_URL;
  return base.replace(/\/+$/, "");
}

export function absoluteUrl(path = "/", baseUrl?: string): string {
  const origin = resolveSiteUrl(baseUrl);
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${origin}${normalizedPath}`;
}

export function buildHomeMeta(baseUrl?: string) {
  const canonical = absoluteUrl("/", baseUrl);
  const ogImage = absoluteUrl(SITE_METADATA.ogImagePath, baseUrl);

  return [
    { title: SITE_METADATA.title },
    { name: "description", content: SITE_METADATA.description },
    { property: "og:site_name", content: SITE_METADATA.siteName },
    { property: "og:locale", content: SITE_METADATA.locale },
    { property: "og:type", content: "website" },
    { property: "og:url", content: canonical },
    { property: "og:title", content: SITE_METADATA.ogTitle },
    { property: "og:description", content: SITE_METADATA.ogDescription },
    { property: "og:image", content: ogImage },
    { property: "og:image:alt", content: SITE_METADATA.ogImageAlt },
    { property: "og:image:width", content: SITE_METADATA.ogImageWidth },
    { property: "og:image:height", content: SITE_METADATA.ogImageHeight },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: SITE_METADATA.ogTitle },
    { name: "twitter:description", content: SITE_METADATA.ogDescription },
    { name: "twitter:image", content: ogImage },
    { name: "twitter:image:alt", content: SITE_METADATA.ogImageAlt },
  ];
}

export function buildStructuredData(baseUrl?: string) {
  const siteRoot = resolveSiteUrl(baseUrl);
  const homeUrl = `${siteRoot}/`;
  const ogImage = absoluteUrl(SITE_METADATA.ogImagePath, baseUrl);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteRoot}/#website`,
        url: homeUrl,
        name: SITE_METADATA.siteName,
        description: SITE_METADATA.description,
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": `${siteRoot}/#coach`,
        name: "Lukas Keller",
        jobTitle: "Founder & Head Strength & Conditioning Coach",
        url: homeUrl,
        image: ogImage,
        workLocation: {
          "@type": "Place",
          name: "Keller Atelier · Lake Walensee, Switzerland",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Walensee",
            addressRegion: "SG",
            addressCountry: "CH",
          },
        },
      },
      {
        "@type": "ItemList",
        "@id": `${siteRoot}/#programs`,
        name: "Keller Atelier Digital Training Systems",
        itemListElement: programs.map((program, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Product",
            name: program.title,
            description: `${program.focus}. ${program.outcome}`,
            brand: {
              "@type": "Brand",
              name: SITE_METADATA.brandName,
            },
            offers: {
              "@type": "Offer",
              priceCurrency: CURRENCY,
              price: String(program.price),
              availability: "https://schema.org/InStock",
              url: `${siteRoot}/#enquiry`,
            },
          },
        })),
      },
    ],
  };
}
