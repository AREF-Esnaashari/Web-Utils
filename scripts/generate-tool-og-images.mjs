// Renders one Open Graph image per tool page into out/og/<slug>.png. Runs at the end of `npm run build`.
//
// The list of images comes from the built HTML itself: every page whose og:image points at /og/<slug>.png
// gets a card with that page's own og:title and og:description. So an image exists for every page that
// references one, and a page can never point at a missing image. Tool categories come from
// lib/constants/toolbox-catalog.ts.
//
// Needs Playwright's Chromium (`npx playwright install chromium`).

import { mkdir, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";
import { OG_HEIGHT, OG_WIDTH, OUT, ROOT, assertGeistLoaded, badgesHtml, baseCss, geistFontDataUrl, logoSvg, lucideSvg } from "./og-shared.mjs";

const OG_DIR = path.join(OUT, "og");
const WORKERS = 4;
const OG_IMAGE_RE = /<meta property="og:image" content="[^"]*\/og\/([a-z0-9-]+)\.png"/;
/** Boilerplate the catalog appends to every description; the badges on the card already say it. */
const BOILERPLATE_RE = /\s*Free, private, runs 100% in your browser with no file uploads\.?\s*$/;

/** Catalog category → [lucide icon, label]. */
const CATEGORIES = {
    images: ["image", "Image tools"],
    pdf: ["file-text", "PDF tools"],
    calc: ["calculator", "Calculators"],
    developer: ["code-xml", "Developer tools"],
    audio: ["music", "Audio tools"],
    text: ["type", "Text tools"],
    data: ["braces", "Data tools"],
    business: ["briefcase", "Business tools"],
    design: ["palette", "Design tools"],
    social: ["share-2", "Social tools"],
    security: ["lock", "Security tools"],
    files: ["folder-archive", "File tools"],
    video: ["video", "Video tools"],
    tool: ["wrench", "Web Utils tool"],
};

function decodeEntities(text) {
    return text
        .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
        .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&");
}

function metaContent(html, property) {
    const match = html.match(new RegExp(`<meta property="${property}" content="([^"]*)"`));
    return match ? decodeEntities(match[1]) : "";
}

/** slug → catalog category, read from the catalog source (plain regex: CI runs Node 22, which cannot import .ts). */
async function catalogCategories() {
    const source = await readFile(path.join(ROOT, "lib", "constants", "toolbox-catalog.ts"), "utf8");
    const categories = new Map();
    for (const match of source.matchAll(/slug:\s*"([^"]+)"[\s\S]*?category:\s*"([^"]+)"/g)) categories.set(match[1], match[2]);
    return categories;
}

function categoryFor(slug, categories) {
    if (/video|gif|mp4|webm/.test(slug)) return CATEGORIES.video;
    return CATEGORIES[categories.get(slug)] ?? CATEGORIES.tool;
}

async function htmlFiles(dir) {
    const files = [];
    for (const entry of await readdir(dir, { withFileTypes: true })) {
        if (entry.name.startsWith("_next") || entry.name === "og") continue;
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) files.push(...(await htmlFiles(full)));
        else if (entry.name.endsWith(".html")) files.push(full);
    }
    return files;
}

/** One card per /og/<slug>.png referenced by the build, using the English page's text where there is one. */
async function collectCards() {
    const categories = await catalogCategories();
    const cards = new Map();
    // Top-level (English) pages first, so their titles win over translated ones.
    const files = (await htmlFiles(OUT)).sort((a, b) => a.split(path.sep).length - b.split(path.sep).length);
    for (const file of files) {
        const html = await readFile(file, "utf8");
        const slug = html.match(OG_IMAGE_RE)?.[1];
        if (!slug || cards.has(slug)) continue;
        const [icon, category] = categoryFor(slug, categories);
        cards.set(slug, {
            slug,
            title: metaContent(html, "og:title").replace(/\s*\|\s*Web Utils\s*$/, "") || slug,
            description: metaContent(html, "og:description").replace(BOILERPLATE_RE, ""),
            category,
            icon,
        });
    }
    return [...cards.values()];
}

async function template(iconSvgs) {
    const [font, logo, badges] = await Promise.all([geistFontDataUrl(), logoSvg(), badgesHtml()]);
    return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
    ${baseCss(font)}
    .pill {
        margin-top: 64px; align-self: flex-start;
        display: inline-flex; align-items: center; gap: 10px; height: 38px; padding: 0 16px; border-radius: 999px;
        font-size: 17px; font-weight: 500; color: #d4d4d8;
        background: rgba(255, 255, 255, 0.06); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
    }
    .pill svg { width: 18px; height: 18px; }
    h1 {
        margin-top: 22px; width: 680px;
        font-weight: 700; line-height: 1.05; letter-spacing: -0.04em;
        display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
    }
    p.sub {
        margin-top: 20px; width: 640px; font-size: 24px; line-height: 1.4; color: #a1a1aa; letter-spacing: -0.01em;
        display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
    }
    .hero {
        position: absolute; right: 96px; top: 175px; width: 280px; height: 280px; border-radius: 56px;
        display: flex; align-items: center; justify-content: center; color: #09090b;
        background: linear-gradient(160deg, #ffffff, #d4d4d8);
        box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.5), 0 30px 90px rgba(255, 255, 255, 0.16);
    }
    .hero svg { width: 132px; height: 132px; }
    .url { max-width: 420px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
</style>
</head>
<body>
    <div class="glow"></div>
    <div class="grid"></div>
    <div class="hero" id="hero"></div>
    <div class="content">
        <div class="brand">${logo}Web Utils</div>
        <div class="pill"><span id="pill-icon" style="display:flex"></span><span id="category"></span></div>
        <h1 id="title"></h1>
        <p class="sub" id="description"></p>
        <div class="footer">${badges}<span class="url" id="url"></span></div>
    </div>
    <script>window.__ICONS__ = ${JSON.stringify(iconSvgs)};</script>
</body>
</html>`;
}

/** Fills the template for one tool. Text goes in with textContent, so titles can never inject markup. */
function fillCard(card) {
    const icon = window.__ICONS__[card.icon];
    document.getElementById("hero").innerHTML = icon;
    document.getElementById("pill-icon").innerHTML = icon;
    document.getElementById("category").textContent = card.category;
    const title = document.getElementById("title");
    title.textContent = card.title;
    title.style.fontSize = card.title.length <= 16 ? "76px" : card.title.length <= 26 ? "66px" : "56px";
    const description = document.getElementById("description");
    description.textContent = card.description;
    description.style.display = card.description ? "" : "none";
    document.getElementById("url").textContent = `webutils.site/${card.slug}`;
}

const started = Date.now();
const cards = await collectCards();
if (cards.length === 0) {
    console.log("tool-og-images: no pages reference /og/<slug>.png; nothing to render");
    process.exit(0);
}

const iconNames = [...new Set(cards.map((card) => card.icon))];
const iconSvgs = Object.fromEntries(await Promise.all(iconNames.map(async (name) => [name, await lucideSvg(name, 24, 1.75)])));
const html = await template(iconSvgs);
await mkdir(OG_DIR, { recursive: true });

const browser = await chromium.launch();
try {
    const queue = [...cards];
    await Promise.all(
        Array.from({ length: Math.min(WORKERS, cards.length) }, async () => {
            const page = await browser.newPage({ viewport: { width: OG_WIDTH, height: OG_HEIGHT } });
            await page.setContent(html, { waitUntil: "load" });
            await assertGeistLoaded(page);
            for (let card = queue.shift(); card; card = queue.shift()) {
                await page.evaluate(fillCard, card);
                await page.screenshot({ path: path.join(OG_DIR, `${card.slug}.png`), type: "png" });
            }
            await page.close();
        }),
    );
} finally {
    await browser.close();
}
console.log(`tool-og-images: wrote ${cards.length} images to out/og in ${((Date.now() - started) / 1000).toFixed(1)}s`);
