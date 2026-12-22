import { describe, expect, it } from "vitest";
import { buildOgTags, clipForPlatform, decodeEntities, EMPTY_OG_TAGS, extractOgTags, resolvePreview } from "@/lib/open-graph-preview";

const HTML = `<!doctype html><html><head>
<title>Fallback &amp; Title</title>
<meta name="description" content="Plain description">
<meta property="og:title" content="OG &quot;Title&quot;" />
<meta content='Card text' property='og:description'>
<meta property="og:image" content="/img/card.png">
<meta property="og:url" content="https://www.example.com/page">
<meta name="twitter:card" content="summary">
<link rel="canonical" href="https://example.com/canonical">
</head><body></body></html>`;

describe("extractOgTags", () => {
    it("reads og, twitter and fallback tags in any attribute order", () => {
        const t = extractOgTags(HTML);
        expect(t.title).toBe('OG "Title"');
        expect(t.description).toBe("Card text");
        expect(t.image).toBe("/img/card.png");
        expect(t.twitterCard).toBe("summary");
        expect(t.htmlTitle).toBe("Fallback & Title");
        expect(t.metaDescription).toBe("Plain description");
        expect(t.canonical).toBe("https://example.com/canonical");
    });

    it("returns empty tags for empty or unrelated input", () => {
        expect(extractOgTags("")).toEqual(EMPTY_OG_TAGS);
        expect(extractOgTags("<div>hello</div>")).toEqual(EMPTY_OG_TAGS);
    });

    it("keeps the first value when a tag repeats", () => {
        expect(extractOgTags('<meta property="og:title" content="A"><meta property="og:title" content="B">').title).toBe("A");
    });
});

describe("decodeEntities", () => {
    it("decodes named and numeric entities", () => {
        expect(decodeEntities("&lt;a&gt; &#39;x&#39; &#x41;&#66; &unknown;")).toBe("<a> 'x' AB &unknown;");
    });
});

describe("resolvePreview", () => {
    it("resolves relative images and warns about them", () => {
        const p = resolvePreview(extractOgTags(HTML));
        expect(p.card.image).toBe("https://www.example.com/img/card.png");
        expect(p.card.domain).toBe("example.com");
        expect(p.x.largeImage).toBe(false);
        expect(p.issues.some((i) => /relative/.test(i.message))).toBe(true);
    });

    it("reports errors when everything is missing", () => {
        const p = resolvePreview(EMPTY_OG_TAGS);
        expect(p.issues.filter((i) => i.level === "error")).toHaveLength(2);
        expect(p.card.title).toBe("");
    });

    it("rejects a non-http og:url", () => {
        const p = resolvePreview({ ...EMPTY_OG_TAGS, url: "javascript:alert(1)" });
        expect(p.card.url).toBe("");
        expect(p.issues[0].message).toMatch(/absolute/);
    });
});

describe("clipForPlatform", () => {
    it("clips titles to the platform limit and hides LinkedIn descriptions", () => {
        const card = resolvePreview({ ...EMPTY_OG_TAGS, title: "x".repeat(200), description: "d" }).card;
        expect(clipForPlatform(card, "x").title).toHaveLength(70);
        expect(clipForPlatform(card, "linkedin").description).toBe("");
    });
});

describe("buildOgTags", () => {
    it("escapes values and fills sensible defaults", () => {
        const out = buildOgTags({ ...EMPTY_OG_TAGS, title: 'A "b"', image: "https://e.com/i.png" });
        expect(out).toContain('<meta property="og:type" content="website">');
        expect(out).toContain('<meta property="og:title" content="A &quot;b&quot;">');
        expect(out).toContain('<meta name="twitter:card" content="summary_large_image">');
        expect(out).not.toContain("og:description");
    });
});
