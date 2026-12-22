import { describe, expect, it } from "vitest";
import { buildSchema, prune, SCHEMA_TYPES, toScriptTag } from "@/lib/schema-markup";

describe("buildSchema", () => {
    it("builds an Article with author and publisher", () => {
        const r = buildSchema("Article", {
            headline: "Hello",
            authorName: "Ana",
            publisherName: "Pub",
            datePublished: "2026-01-01",
            image: "https://e.com/a.jpg",
        });
        expect(r.ok).toBe(true);
        if (!r.ok) return;
        expect(r.data).toMatchObject({
            "@context": "https://schema.org",
            "@type": "Article",
            author: { "@type": "Person", name: "Ana" },
            publisher: { "@type": "Organization", name: "Pub" },
            dateModified: "2026-01-01",
        });
        expect(r.data.publisher).not.toHaveProperty("logo");
    });

    it("reports required fields and bad URLs", () => {
        const r = buildSchema("Article", { headline: "", image: "not a url" });
        expect(r.ok).toBe(false);
        if (r.ok) return;
        expect(r.errors).toEqual(expect.arrayContaining(["Headline is required.", "Author name is required.", "Image URL must be a full URL starting with https://."]));
    });

    it("builds a Product offer and gtin key by length", () => {
        const r = buildSchema("Product", { name: "Mug", price: "9.5", currency: "eur", gtin: "4006381333931", availability: "InStock" });
        expect(r.ok).toBe(true);
        if (!r.ok) return;
        expect(r.data.gtin13).toBe("4006381333931");
        expect(r.data.offers).toMatchObject({ price: "9.5", priceCurrency: "EUR", availability: "https://schema.org/InStock" });
    });

    it("rejects price without currency and out-of-range ratings", () => {
        const r = buildSchema("Product", { name: "Mug", price: "9", ratingValue: "7", reviewCount: "3" });
        expect(r.ok).toBe(false);
        if (r.ok) return;
        expect(r.errors.join(" ")).toMatch(/currency/);
        expect(r.errors.join(" ")).toMatch(/between 1 and 5/);
    });

    it("parses FAQ and breadcrumb lines", () => {
        const faq = buildSchema("FAQPage", { faqs: "Q1? | A1\n\nQ2? | A2" });
        expect(faq.ok && (faq.data.mainEntity as unknown[]).length).toBe(2);
        const bad = buildSchema("FAQPage", { faqs: "no separator" });
        expect(bad.ok).toBe(false);
        const crumbs = buildSchema("BreadcrumbList", { items: "Home | https://e.com/\nBlog | https://e.com/blog" });
        expect(crumbs.ok && crumbs.data.itemListElement).toEqual([
            { "@type": "ListItem", position: 1, name: "Home", item: "https://e.com/" },
            { "@type": "ListItem", position: 2, name: "Blog", item: "https://e.com/blog" },
        ]);
        expect(buildSchema("BreadcrumbList", { items: "Home | /relative" }).ok).toBe(false);
    });

    it("validates Organization sameAs and email", () => {
        expect(buildSchema("Organization", { name: "X", url: "https://x.com", sameAs: "x.com/me" }).ok).toBe(false);
        expect(buildSchema("Organization", { name: "X", url: "https://x.com", email: "bad" }).ok).toBe(false);
        const ok = buildSchema("Organization", { name: "X", url: "https://x.com", sameAs: "https://a.com\nhttps://b.com" });
        expect(ok.ok && ok.data.sameAs).toEqual(["https://a.com", "https://b.com"]);
    });

    it("checks Event dates and location by attendance mode", () => {
        expect(buildSchema("Event", { name: "E", startDate: "2026-02-02T10:00", endDate: "2026-02-01T10:00", address: "A" }).ok).toBe(false);
        expect(buildSchema("Event", { name: "E", startDate: "2026-02-02T10:00" }).ok).toBe(false);
        const online = buildSchema("Event", { name: "E", startDate: "2026-02-02T10:00", attendanceMode: "Online", onlineUrl: "https://e.com/live" });
        expect(online.ok && online.data.location).toEqual({ "@type": "VirtualLocation", url: "https://e.com/live" });
    });

    it("every type has a definition with at least one required field", () => {
        for (const d of SCHEMA_TYPES) expect(d.fields.some((f) => f.required), d.type).toBe(true);
    });
});

describe("helpers", () => {
    it("prunes empty values", () => {
        expect(prune({ a: "", b: [], c: { "@type": "X" }, d: " v ", e: 0 })).toEqual({ d: "v", e: 0 });
    });

    it("escapes < in the script tag", () => {
        const tag = toScriptTag({ name: "</script><b>" });
        expect(tag).not.toContain("</script><b>");
        expect(tag).toContain("\\u003c/script>");
        expect(tag.startsWith('<script type="application/ld+json">')).toBe(true);
    });
});
