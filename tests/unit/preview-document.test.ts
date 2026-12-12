import { describe, expect, it } from "vitest";
import {
    PREVIEW_SANDBOX_WITH_JS,
    buildPreviewDocument,
    escapeHtmlAttribute,
    svgToDataUrl,
} from "@/lib/preview-document";

describe("buildPreviewDocument", () => {
    it("wraps markup in a document with a transparent body", () => {
        const html = buildPreviewDocument("<p>hi</p>");
        expect(html).toContain("<!DOCTYPE html>");
        expect(html).toContain("<p>hi</p>");
        expect(html).toContain("background-color: transparent");
        expect(html).not.toContain("bootstrap");
        expect(html).not.toContain("cdn.tailwindcss.com");
    });

    it("injects Bootstrap and Tailwind when asked", () => {
        const html = buildPreviewDocument("<div class='btn'>ok</div>", { useBootstrap: true, useTailwind: true });
        expect(html).toContain("bootstrap@5.3.3");
        expect(html).toContain("cdn.tailwindcss.com");
    });
});

describe("escapeHtmlAttribute", () => {
    it("escapes characters that would break srcdoc", () => {
        expect(escapeHtmlAttribute(`<a href="x&y">`)).toBe("&lt;a href=&quot;x&amp;y&quot;&gt;");
    });
});

describe("svgToDataUrl", () => {
    it("adds the SVG namespace when it is missing", () => {
        const url = svgToDataUrl('<svg width="10" height="10"></svg>');
        expect(url.startsWith("data:image/svg+xml")).toBe(true);
        expect(decodeURIComponent(url)).toContain('xmlns="http://www.w3.org/2000/svg"');
    });
});

describe("sandbox flags", () => {
    it("lets scripts run without same-origin", () => {
        expect(PREVIEW_SANDBOX_WITH_JS).toContain("allow-scripts");
        expect(PREVIEW_SANDBOX_WITH_JS).not.toContain("allow-same-origin");
    });
});
