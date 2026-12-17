// Renders the site-wide Open Graph image (app/opengraph-image.png).
//
//   npm run build            # once, so the Geist font files exist in out/
//   npm run og:image
//
// The card is laid out at the 1200×630 Open Graph size and rendered at 2× (2400×1260) so it stays
// sharp on high-density screens and when platforms downscale it. Per-tool images are built by
// scripts/generate-tool-og-images.mjs with the same look (see scripts/og-shared.mjs).

import { writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";
import { OG_HEIGHT, OG_WIDTH, ROOT, assertGeistLoaded, badgesHtml, baseCss, geistFontDataUrl, logoSvg, lucideSvg } from "./og-shared.mjs";

const OUTPUT = path.join(ROOT, "app", "opengraph-image.png");
const ALT_OUTPUT = path.join(ROOT, "app", "opengraph-image.alt.txt");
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

async function html() {
    const [font, logo, badges] = await Promise.all([geistFontDataUrl(), logoSvg(), badgesHtml()]);
    const tiles = await Promise.all(
        TILES.map(async ([icon, label]) => `<div class="tile"><span class="icon">${await lucideSvg(icon, 30)}</span><span>${label}</span></div>`),
    );

    return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
    ${baseCss(font)}
    h1 {
        margin-top: 78px; width: 580px;
        font-size: 62px; line-height: 1.04; font-weight: 700; letter-spacing: -0.045em;
    }
    h1 .muted { color: #a1a1aa; }
    p.sub { margin-top: 24px; width: 540px; font-size: 24px; line-height: 1.4; color: #a1a1aa; letter-spacing: -0.01em; }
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
        <div class="brand">${logo}Web Utils</div>
        <h1>Free tools <span class="muted">that run in your browser.</span></h1>
        <p class="sub">PDFs, images, video, audio, code and data. Your files never leave this device.</p>
        <div class="footer">${badges}<span class="url">webutils.site</span></div>
    </div>
</body>
</html>`;
}

const browser = await chromium.launch();
try {
    const page = await browser.newPage({ viewport: { width: OG_WIDTH, height: OG_HEIGHT }, deviceScaleFactor: SCALE });
    await page.setContent(await html(), { waitUntil: "load" });
    await assertGeistLoaded(page);
    await page.screenshot({ path: OUTPUT, type: "png" });
    await writeFile(ALT_OUTPUT, `${ALT}\n`);
    console.log(`og-image: wrote ${path.relative(ROOT, OUTPUT)} (${OG_WIDTH * SCALE}×${OG_HEIGHT * SCALE})`);
} finally {
    await browser.close();
}
