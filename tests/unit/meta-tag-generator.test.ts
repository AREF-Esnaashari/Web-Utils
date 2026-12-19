import { describe, expect, it } from "vitest";
import { generateMetaTags } from "@/lib/meta-tag-generator";
const valid = { title: 'A "title"', description: "<hello> & goodbye", url: "https://example.com/?a=1&b=2", image: "" };
describe("generateMetaTags", () => {
    it("escapes user text and creates canonical and Open Graph tags", () => {
        const output = generateMetaTags(valid);
        expect(output).toContain("<title>A &quot;title&quot;</title>");
        expect(output).toContain("&lt;hello&gt; &amp; goodbye");
        expect(output).toContain('href="https://example.com/?a=1&amp;b=2"');
    });
    it("rejects missing input and unsafe URLs", () => {
        expect(() => generateMetaTags({ ...valid, title: " " })).toThrow();
        expect(() => generateMetaTags({ ...valid, image: "javascript:alert(1)" })).toThrow();
    });
});
