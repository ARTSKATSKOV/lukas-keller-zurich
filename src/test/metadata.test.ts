import { describe, expect, it } from "vitest";
import {
  DEFAULT_SITE_URL,
  absoluteUrl,
  buildHomeMeta,
  buildStructuredData,
  resolveSiteUrl,
} from "@/data/metadata";

describe("centralized SEO metadata & Schema.org structured data", () => {
  it("normalizes trailing slashes and falls back cleanly when baseUrl is empty", () => {
    expect(resolveSiteUrl("https://lukaskeller.ch///")).toBe("https://lukaskeller.ch");
    expect(resolveSiteUrl("   ")).toBe(DEFAULT_SITE_URL);
    expect(absoluteUrl("/og-image.png", "https://lukaskeller.ch/")).toBe(
      "https://lukaskeller.ch/og-image.png",
    );
    expect(absoluteUrl("sitemap.xml", "https://lukaskeller.ch")).toBe(
      "https://lukaskeller.ch/sitemap.xml",
    );
  });

  it("builds absolute Open Graph and Twitter preview tags", () => {
    const meta = buildHomeMeta("https://lukas-keller-zurich.vercel.app");
    expect(meta).toContainEqual({
      property: "og:url",
      content: "https://lukas-keller-zurich.vercel.app/",
    });
    expect(meta).toContainEqual({
      property: "og:image",
      content: "https://lukas-keller-zurich.vercel.app/og-image.png",
    });
    expect(meta).toContainEqual({
      name: "twitter:image",
      content: "https://lukas-keller-zurich.vercel.app/og-image.png",
    });
  });

  it("generates valid Schema.org @graph with WebSite, Coach Person, and 3 CHF Product offers", () => {
    const jsonLd = buildStructuredData("https://lukas-keller-zurich.vercel.app");
    expect(jsonLd["@context"]).toBe("https://schema.org");
    expect(jsonLd["@graph"]).toHaveLength(3);

    const itemList = jsonLd["@graph"][2];
    expect(itemList?.["@type"]).toBe("ItemList");
    const elements =
      itemList && "itemListElement" in itemList ? itemList.itemListElement : undefined;
    expect(elements).toHaveLength(3);
    expect(elements?.[0]?.item.offers.priceCurrency).toBe("CHF");
    expect(elements?.[0]?.item.offers.price).toBe("149");
  });
});
