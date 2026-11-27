import { CURRENCY, programs } from "@/data/programs";

export const DEFAULT_SITE_URL = "http://localhost:5173";

export const SITE_METADATA = {
  brandName: "Lukas Keller",
  siteName: "Lukas Keller — Structured Strength Programs",
  author: "Lukas Keller",
  locale: "en_CH",
  themeColor: "#141311",
  title: "Lukas Keller — Structured Strength Programs, Zurich",
  description:
    "Self-guided strength, conditioning and mobility programs by Zurich S&C coach Lukas Keller. 30–50 minute sessions, one-time payment.",
  ogTitle: "Lukas Keller — Engineered Strength Programs",
  ogDescription: "Structured, self-guided training systems for busy professionals. Zero guesswork.",
  ogImagePath: "/og-image.png",
  ogImageAlt: "Lukas Keller — Engineered Strength Programs in Zurich, Switzerland",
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
        name: SITE_METADATA.brandName,
        jobTitle: "Strength & Conditioning Coach",
        url: homeUrl,
        image: ogImage,
        workLocation: {
          "@type": "Place",
          name: "Zurich, Switzerland",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Zurich",
            addressCountry: "CH",
          },
        },
      },
      {
        "@type": "ItemList",
        "@id": `${siteRoot}/#programs`,
        name: "Structured Strength & Conditioning Systems",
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
              url: `${siteRoot}/#programs`,
            },
          },
        })),
      },
    ],
  };
}
