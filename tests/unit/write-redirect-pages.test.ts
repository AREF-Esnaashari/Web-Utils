import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { parseRedirects, writeRedirectPages } from "../../scripts/write-redirect-pages.mjs";

describe("write-redirect-pages", () => {
    it("reads every redirect in public/_redirects", () => {
        const redirects = parseRedirects(readFileSync(join(process.cwd(), "public", "_redirects"), "utf8"));
        expect(redirects).toContainEqual(["/view", "/json-formatter"]);
        expect(redirects).toContainEqual(["/view/android-xml", "/android-xml-viewer"]);
        expect(redirects.every(([from, to]: [string, string]) => from.startsWith("/") && to.startsWith("/"))).toBe(true);
    });

    it("writes a page for both URL forms that points to the new URL", () => {
        const root = mkdtempSync(join(tmpdir(), "redirects-"));
        try {
            writeRedirectPages(root, [["/view/html", "/html-preview"]]);
            for (const file of ["view/html.html", "view/html/index.html"]) {
                const html = readFileSync(join(root, file), "utf8");
                expect(html).toContain('<link rel="canonical" href="https://webutils.site/html-preview">');
                expect(html).toContain('content="0; url=/html-preview"');
            }
            expect(existsSync(join(root, "view.html"))).toBe(false);
        } finally {
            rmSync(root, { recursive: true, force: true });
        }
    });
});
