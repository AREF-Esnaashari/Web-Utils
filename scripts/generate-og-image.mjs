// Renders the site-wide Open Graph image (app/opengraph-image.png).
//
//   npm run build            # once, so the Geist font files exist in out/
//   npm run og:image
//
// The card is laid out at the 1200×630 Open Graph size and rendered at 2× (2400×1260) so it stays
// sharp on high-density screens and when platforms downscale it. It uses the real logo
// (public/logo.svg), the site's Geist font and Lucide icons, so it matches the app.

import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT = path.join(ROOT, "app", "opengraph-image.png");
const ALT_OUTPUT = path.join(ROOT, "app", "opengraph-image.alt.txt");
const WIDTH = 1200;
const HEIGHT = 630;
const SCALE = 2;

const ALT = "Web Utils — Free tools for PDFs, images, video, audio, code and data that run in your browser. No uploads, no sign-up.";

/** Category tiles on the right: [lucide icon, label]. */
const TILES = [
    ["file-text", "PDF"],
    ["image", "Images"],
    ["video", "Video"],
    ["music", "Audio"],
    ["code-xml", "Code"],
    ["braces", "Data"],
    ["calculator", "Calculators"],
    ["palette", "Design"],
    ["lock", "Security"],
];

const BADGES = [
    ["cloud-off", "No uploads"],
    ["user-x", "No sign-up"],
    ["wifi-off", "Works offline"],
];

async function lucideSvg(name, size, strokeWidth = 1.75) {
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

/** Finds the Geist variable font that `next/font` copied into the static export. */
async function geistFontDataUrl() {
    const chunks = path.join(ROOT, "out", "_next", "static", "chunks");
    let files;
    try {
        files = (await readdir(chunks)).filter((file) => file.endsWith(".css"));
    } catch {
        throw new Error("out/ is missing. Run `npm run build` first so the Geist font files exist.");
    }
    for (const file of files) {
        const css = await readFile(path.join(chunks, file), "utf8");
        const rule = css
            .split("}")
            .find((block) => /font-family:Geist;/.test(block) && /unicode-range:U\+\?\?/.test(block));
        const match = rule?.match(/url\(\.\.\/media\/([^)]+\.woff2)\)/);
        if (match) {
            const font = await readFile(path.join(ROOT, "out", "_next", "static", "media", match[1]));
            return `data:font/woff2;base64,${font.toString("base64")}`;
        }
    }
    throw new Error("Could not find the Geist font in out/_next/static. Rebuild with `npm run build`.");
}

async function html() {
    const [font, logo] = await Promise.all([geistFontDataUrl(), readFile(path.join(ROOT, "public", "logo.svg"), "utf8")]);
    const tiles = await Promise.all(
        TILES.map(async ([icon, label]) => `<div class="tile"><span class="icon">${await lucideSvg(icon, 30)}</span><span>${label}</span></div>`),
    );
    const badges = await Promise.all(BADGES.map(async ([icon, label]) => `<span class="badge">${await lucideSvg(icon, 17, 2)}${label}</span>`));

    return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
    @font-face { font-family: Geist; src: url(${font}) format("woff2"); font-weight: 100 900; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: ${WIDTH}px; height: ${HEIGHT}px; }
    body {
        position: relative;
        overflow: hidden;
        font-family: Geist, sans-serif;
        color: #fafafa;
        background: #09090b;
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
    h1 {
        margin-top: 78px; width: 580px;
        font-size: 62px; line-height: 1.04; font-weight: 700; letter-spacing: -0.045em;
    }
    h1 .muted { color: #a1a1aa; }
    p.sub { margin-top: 24px; width: 540px; font-size: 24px; line-height: 1.4; color: #a1a1aa; letter-spacing: -0.01em; }
    .footer { margin-top: auto; display: flex; align-items: center; gap: 12px; }
    .badge {
        display: inline-flex; align-items: center; gap: 8px; height: 40px; padding: 0 16px; border-radius: 999px;
        font-size: 17px; font-weight: 500; color: #e4e4e7;
        background: rgba(255, 255, 255, 0.06); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
    }
    .url { margin-left: auto; font-size: 20px; font-weight: 500; color: #a1a1aa; letter-spacing: -0.01em; }
    .tiles {
        position: absolute; right: 72px; top: 122px;
        display: grid; grid-template-columns: repeat(3, 128px); gap: 16px;
    }
    .tile {
        height: 112px; border-radius: 18px;
        display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px;
        font-size: 16px; font-weight: 500; color: #d4d4d8;
        background: linear-gradient(180deg, #1f1f23, #141417);
        box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12), 0 12px 30px rgba(0, 0, 0, 0.35);
    }
    .tile .icon { color: #fafafa; display: flex; }
    .tile:nth-child(5) {
        background: #fafafa; color: #18181b;
        box-shadow: 0 0 0 1px #fafafa, 0 18px 50px rgba(255, 255, 255, 0.18);
    }
    .tile:nth-child(5) .icon { color: #09090b; }
</style>
</head>
<body>
    <div class="glow"></div>
    <div class="grid"></div>
    <div class="tiles">${tiles.join("")}</div>
    <div class="content">
        <div class="brand">${logo.replace(/<\?xml[^>]*>/, "")}Web Utils</div>
        <h1>Free tools <span class="muted">that run in your browser.</span></h1>
        <p class="sub">PDFs, images, video, audio, code and data. Your files never leave this device.</p>
        <div class="footer">${badges.join("")}<span class="url">webutils.site</span></div>
    </div>
</body>
</html>`;
}

const browser = await chromium.launch();
try {
    const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: SCALE });
    await page.setContent(await html(), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const fontLoaded = await page.evaluate(() => document.fonts.check('700 62px "Geist"'));
    if (!fontLoaded) throw new Error("Geist did not load; the image would fall back to a system font.");
    await page.screenshot({ path: OUTPUT, type: "png", omitBackground: false });
    await writeFile(ALT_OUTPUT, `${ALT}\n`);
    console.log(`og-image: wrote ${path.relative(ROOT, OUTPUT)} (${WIDTH * SCALE}×${HEIGHT * SCALE})`);
} finally {
    await browser.close();
}
