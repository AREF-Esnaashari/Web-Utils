import { describe, expect, it } from "vitest";
import { isThinCatalogPath } from "@/lib/catalog";
import { catalogSpec } from "@/lib/catalog-kind";
import { runCatalogTool } from "@/lib/catalog-ops";
import {
    encodeHtmlEntities,
    parseHtmlEntityOptionsFromFields,
    validateHtmlEntityOptions,
} from "@/lib/html-entities";
import { htmlEntityEncoder } from "@/lib/tools/developer";

describe("html entity encoder", () => {
    it("has expected catalog spec and is not treated as thin content", () => {
        const spec = catalogSpec("html-entity-encoder");
        expect(spec.ui).toBe("text");
        expect(spec.op).toBe("developer");
        expect(isThinCatalogPath("/html-entity-encoder")).toBe(false);
    });

    it("encodes HTML syntax characters, quotes, and Unicode symbols as named entities by default", () => {
        const res = encodeHtmlEntities('<div class="card">Tom & \'Jerry\' © — € 🚀</div>');
        expect(res.text).toBe(
            "&lt;div class=&quot;card&quot;&gt;Tom &amp; &apos;Jerry&apos; &copy; &mdash; &euro; &#128640;&lt;/div&gt;",
        );
        expect(res.encodedCount).toBe(13);
        expect(res.preservedCount).toBe(0);
    });

    it("supports decimal and hex entity formats including astral code points", () => {
        expect(encodeHtmlEntities("&<🚀", { format: "decimal" }).text).toBe("&#38;&#60;&#128640;");
        expect(encodeHtmlEntities("&<🚀", { format: "hex" }).text).toBe("&#x26;&#x3C;&#x1F680;");
    });

    it("respects scope (special, non-ascii, all) and encodeQuotes", () => {
        expect(encodeHtmlEntities('<a>© "hi"</a>', { scope: "special" }).text).toBe(
            "&lt;a&gt;© &quot;hi&quot;&lt;/a&gt;",
        );
        expect(encodeHtmlEntities('"quoted" & \'single\'', { encodeQuotes: false }).text).toBe(
            '"quoted" &amp; \'single\'',
        );
        expect(encodeHtmlEntities("AB\nC", { scope: "all", format: "decimal" }).text).toBe(
            "&#65;&#66;\n&#67;",
        );
        expect(encodeHtmlEntities("a\tb\x00c", { scope: "non-ascii", format: "hex" }).text).toBe(
            "a\tb&#x0;c",
        );
    });

    it("preserves existing entities when preserveExistingEntities is true and double-encodes otherwise", () => {
        const input = "&amp; &#38; &#x26; & <";
        expect(encodeHtmlEntities(input).text).toBe("&amp;amp; &amp;#38; &amp;#x26; &amp; &lt;");

        const preserved = encodeHtmlEntities(input, { preserveExistingEntities: true });
        expect(preserved.text).toBe("&amp; &#38; &#x26; &amp; &lt;");
        expect(preserved.preservedCount).toBe(3);
        expect(preserved.encodedCount).toBe(2);

        const uppercaseHex = encodeHtmlEntities("&#X26;", { preserveExistingEntities: true });
        expect(uppercaseHex.text).toBe("&#X26;");
        expect(uppercaseHex.preservedCount).toBe(1);
        expect(uppercaseHex.encodedCount).toBe(0);
    });

    it("validates inputs and options and rejects invalid or empty values", () => {
        expect(() => encodeHtmlEntities("")).toThrow("Enter some text or HTML to encode.");
        expect(() => encodeHtmlEntities(123 as unknown as string)).toThrow("The input must be text.");
        expect(() => validateHtmlEntityOptions({ format: "octal" as "named" })).toThrow('"format" must be one of');
        expect(() => validateHtmlEntityOptions({ scope: "word" as "all" })).toThrow('"scope" must be one of');
        expect(() =>
            validateHtmlEntityOptions({ encodeQuotes: "yes" as unknown as boolean }),
        ).toThrow('"encodeQuotes" must be true or false.');
        expect(() =>
            validateHtmlEntityOptions({ preserveExistingEntities: "no" as unknown as boolean }),
        ).toThrow('"preserveExistingEntities" must be true or false.');
        expect(() => parseHtmlEntityOptionsFromFields({ encodeQuotes: "maybe" })).toThrow(
            "must be true or false",
        );
    });

    it("integrates with lib/tools/developer.ts and runCatalogTool", async () => {
        const direct = await htmlEntityEncoder("a & b", { format: "hex", scope: "all" });
        expect(direct).toBe("&#x61;&#x20;&#x26;&#x20;&#x62;");

        const catalog = await runCatalogTool("html-entity-encoder", {
            files: [],
            text: "<p>© 2026</p>",
            fields: { format: "named", scope: "non-ascii" },
        });
        expect(catalog.text).toBe("&lt;p&gt;&copy; 2026&lt;/p&gt;");
    });
});
