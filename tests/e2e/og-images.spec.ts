import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";

// Every tool page's og:image must exist in the static export as a 1200×630 PNG. The images are
// rendered by app/og/[image]/route.tsx inside `next build`; a post-build step would not be
// deployed on Vercel, which is how the first version of these images 404ed in production.
const OUT = join(process.cwd(), "out");
const OG_RE = /<meta property="og:image" content="https:\/\/webutils\.site\/og\/([a-z0-9-]+\.png)"/;

function pngSize(file: string) {
    const header = readFileSync(file).subarray(0, 24);
    expect(header.subarray(1, 4).toString("ascii"), `${file} is a PNG`).toBe("PNG");
    return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
}

test("every tool og:image exists as a 1200x630 PNG", () => {
    const referenced = new Set<string>();
    for (const file of readdirSync(OUT).filter((name) => name.endsWith(".html"))) {
        const match = readFileSync(join(OUT, file), "utf8").match(OG_RE);
        if (match) referenced.add(match[1]);
    }
    expect(referenced.size).toBeGreaterThan(800);
    const missing = [...referenced].filter((image) => !existsSync(join(OUT, "og", image)));
    expect(missing).toEqual([]);
    for (const image of ["merge-pdf.png", "bold-text-generator.png"]) {
        expect(pngSize(join(OUT, "og", image))).toEqual({ width: 1200, height: 630 });
    }
});

test("a tool page links its own image and serves it", async ({ page, request }) => {
    await page.goto("/merge-pdf");
    const url = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(url).toBe("https://webutils.site/og/merge-pdf.png");
    const response = await request.get("/og/merge-pdf.png");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("image/png");
});
