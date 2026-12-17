// Shared helpers for the Open Graph image generators:
//   scripts/generate-og-image.mjs        — the site-wide image (app/opengraph-image.png, committed)
//   scripts/generate-tool-og-images.mjs  — one image per tool page (out/og/<slug>.png, built)
//
// Both render HTML with Playwright's Chromium, so the cards use the real Geist font that
// `next/font` ships in the static export, the real logo and Lucide icons.

import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const OUT = path.join(ROOT, "out");
export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

/** Inline SVG for a Lucide icon, read from lucide-react's icon data. */
export async function lucideSvg(name, size, strokeWidth = 1.75) {
    const file = path.join(ROOT, "node_modules", "lucide-react", "dist", "esm", "icons", `${name}.js`);
    const { __iconNode } = await import(pathToFileURL(file).href);
    const children = __iconNode
        .map(([tag, attrs]) => {
            const attributes = Object.entries(attrs)
                .filter(([key]) => key !== "key")
                .map(([key, value]) => `${key}="${value}"`)
                .join(" ");
            return `<${tag} ${attributes}/>`;
        })
        .join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${children}</svg>`;
}

/** The Geist variable font that `next/font` copied into the static export, as a data URL. */
export async function geistFontDataUrl() {
    const chunks = path.join(OUT, "_next", "static", "chunks");
    let files;
    try {
        files = (await readdir(chunks)).filter((file) => file.endsWith(".css"));
    } catch {
        throw new Error("out/ is missing. Run `npm run build` first so the Geist font files exist.");
    }
    for (const file of files) {
        const css = await readFile(path.join(chunks, file), "utf8");
        const rule = css.split("}").find((block) => /font-family:Geist;/.test(block) && /unicode-range:U\+\?\?/.test(block));
        const match = rule?.match(/url\(\.\.\/media\/([^)]+\.woff2)\)/);
        if (match) {
            const font = await readFile(path.join(OUT, "_next", "static", "media", match[1]));
            return `data:font/woff2;base64,${font.toString("base64")}`;
        }
    }
    throw new Error("Could not find the Geist font in out/_next/static. Rebuild with `npm run build`.");
}

export async function logoSvg() {
    return (await readFile(path.join(ROOT, "public", "logo.svg"), "utf8")).replace(/<\?xml[^>]*>/, "");
}

/** Styles shared by every card: background, dot grid, glow, brand row and trust badges. */
export function baseCss(font) {
    return `
    @font-face { font-family: Geist; src: url(${font}) format("woff2"); font-weight: 100 900; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: ${OG_WIDTH}px; height: ${OG_HEIGHT}px; }
    body {
        position: relative; overflow: hidden;
        font-family: Geist, sans-serif; color: #fafafa; background: #09090b;
        -webkit-font-smoothing: antialiased;
    }
    .grid {
        position: absolute; inset: 0;
        background-image: radial-gradient(rgba(255, 255, 255, 0.09) 1px, transparent 1px);
        background-size: 24px 24px;
        mask-image: radial-gradient(ellipse 75% 85% at 78% 50%, #000 30%, transparent 80%);
    }
    .glow {
        position: absolute; width: 760px; height: 760px; right: -170px; top: -65px; border-radius: 50%;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.10), rgba(255, 255, 255, 0) 65%);
    }
    .content { position: absolute; inset: 0; padding: 64px 72px; display: flex; flex-direction: column; }
    .brand { display: flex; align-items: center; gap: 16px; font-size: 28px; font-weight: 600; letter-spacing: -0.02em; }
    .brand svg { width: 52px; height: 52px; border-radius: 12px; box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.14); }
    .footer { margin-top: auto; display: flex; align-items: center; gap: 12px; }
    .badge {
        display: inline-flex; align-items: center; gap: 8px; height: 40px; padding: 0 16px; border-radius: 999px;
        font-size: 17px; font-weight: 500; color: #e4e4e7;
        background: rgba(255, 255, 255, 0.06); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
    }
    .url { margin-left: auto; font-size: 20px; font-weight: 500; color: #a1a1aa; letter-spacing: -0.01em; }`;
}

const BADGES = [
    ["cloud-off", "No uploads"],
    ["user-x", "No sign-up"],
    ["wifi-off", "Works offline"],
];

export async function badgesHtml() {
    const badges = await Promise.all(BADGES.map(async ([icon, label]) => `<span class="badge">${await lucideSvg(icon, 17, 2)}${label}</span>`));
    return badges.join("");
}

/** Fails loudly instead of silently rendering with a fallback system font. */
export async function assertGeistLoaded(page) {
    await page.evaluate(() => document.fonts.ready);
    const ok = await page.evaluate(() => document.fonts.check('700 40px "Geist"'));
    if (!ok) throw new Error("Geist did not load; the image would fall back to a system font.");
}
