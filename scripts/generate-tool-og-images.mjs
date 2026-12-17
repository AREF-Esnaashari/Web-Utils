// Renders one Open Graph image per tool page into out/og/<slug>.png. Runs at the end of `npm run build`.
//
// The list of images comes from the built HTML itself: every page whose og:image points at /og/<slug>.png
// gets a card with that page's own og:title and og:description. So an image exists for every page that
// references one, and a page can never point at a missing image. Tool categories come from
// lib/constants/toolbox-catalog.ts.
//
// Rendering uses Satori + resvg as bundled by Next.js (next/dist/compiled/@vercel/og), so no browser is
// needed and the build works anywhere (Vercel, GitHub Actions, locally). Fonts are the static Geist files
// from the `geist` package; Satori cannot read the variable font the site itself loads.

import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { availableParallelism } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "out");
const OG_DIR = path.join(OUT, "og");
const WIDTH = 1200;
const HEIGHT = 630;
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

const BADGES = [
    ["cloud-off", "No uploads"],
    ["user-x", "No sign-up"],
    ["wifi-off", "Works offline"],
];

// ---------------------------------------------------------------- collecting cards (main thread)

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

// ---------------------------------------------------------------- rendering (worker threads)

/**
 * Minimal element factory for Satori, which takes plain { type, props } objects. Satori counts any
 * children array as several children (and then demands display: flex), so a single child is passed
 * on its own and no children as undefined.
 */
const h = (type, style, ...children) => {
    const kids = children.flat().filter((c) => c !== null && c !== false && c !== undefined);
    return { type, props: { style, children: kids.length === 0 ? undefined : kids.length === 1 ? kids[0] : kids } };
};
const img = (src, size, style = {}) => ({ type: "img", props: { src, width: size, height: size, style: { width: size, height: size, ...style } } });

async function lucideDataUrl(name, color, strokeWidth = 1.75) {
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
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${children}</svg>`;
    return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

async function loadAssets() {
    const fontDir = path.join(ROOT, "node_modules", "geist", "dist", "fonts", "geist-sans");
    const font = async (file, weight) => ({ name: "Geist", data: await readFile(path.join(fontDir, file)), weight, style: "normal" });
    const fonts = await Promise.all([
        font("Geist-Regular.ttf", 400),
        font("Geist-Medium.ttf", 500),
        font("Geist-SemiBold.ttf", 600),
        font("Geist-Bold.ttf", 700),
    ]);
    const logo = `data:image/svg+xml;base64,${(await readFile(path.join(ROOT, "public", "logo.svg"))).toString("base64")}`;
    const icons = {};
    for (const [icon] of Object.values(CATEGORIES)) {
        icons[icon] = { hero: await lucideDataUrl(icon, "#09090b"), pill: await lucideDataUrl(icon, "#d4d4d8") };
    }
    const badges = await Promise.all(BADGES.map(async ([icon, label]) => ({ label, src: await lucideDataUrl(icon, "#e4e4e7", 2) })));
    return { fonts, logo, icons, badges };
}

/** Full-card glow centred on the icon tile, with eased stops so it fades out without a visible edge. */
const GLOW = `data:image/svg+xml;base64,${Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">` +
        `<defs><radialGradient id="g" cx="964" cy="315" r="560" gradientUnits="userSpaceOnUse">` +
        `<stop offset="0" stop-color="#fff" stop-opacity="0.15"/>` +
        `<stop offset="0.3" stop-color="#fff" stop-opacity="0.08"/>` +
        `<stop offset="0.6" stop-color="#fff" stop-opacity="0.025"/>` +
        `<stop offset="1" stop-color="#fff" stop-opacity="0"/>` +
        `</radialGradient></defs><rect width="${WIDTH}" height="${HEIGHT}" fill="url(#g)"/></svg>`,
).toString("base64")}`;

function shortUrl(slug, max = 46) {
    const url = `webutils.site/${slug}`;
    return url.length <= max ? url : `${url.slice(0, max - 1)}…`;
}

function titleSize(title) {
    return title.length <= 16 ? 76 : title.length <= 26 ? 66 : 56;
}

function card({ slug, title, description, category, icon }, { logo, icons, badges }) {
    const size = titleSize(title);
    const pillStyle = {
        display: "flex", alignItems: "center", gap: 8, height: 40, padding: "0 16px", borderRadius: 999,
        fontSize: 17, fontWeight: 500, color: "#e4e4e7",
        backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)",
    };
    return h(
        "div",
        { width: WIDTH, height: HEIGHT, display: "flex", position: "relative", backgroundColor: "#09090b", color: "#fafafa", fontFamily: "Geist" },
        // Soft glow behind the icon, drawn as an SVG radialGradient: Satori's CSS radial gradients leave
        // hard edges once resvg rasterizes them.
        { type: "img", props: { src: GLOW, width: WIDTH, height: HEIGHT, style: { position: "absolute", left: 0, top: 0, width: WIDTH, height: HEIGHT } } },
        h(
            "div",
            {
                position: "absolute", right: 96, top: 175, width: 280, height: 280, borderRadius: 56,
                display: "flex", alignItems: "center", justifyContent: "center",
                backgroundImage: "linear-gradient(160deg, #ffffff, #d4d4d8)",
            },
            img(icons[icon].hero, 132),
        ),
        h(
            "div",
            { position: "absolute", left: 0, top: 0, width: WIDTH, height: HEIGHT, padding: "64px 72px", display: "flex", flexDirection: "column" },
            h(
                "div",
                { display: "flex", alignItems: "center", gap: 16, fontSize: 28, fontWeight: 600, letterSpacing: -0.5 },
                img(logo, 52, { borderRadius: 12, border: "1px solid rgba(255,255,255,0.14)" }),
                "Web Utils",
            ),
            h("div", { display: "flex", marginTop: 64 }, h("div", pillStyle, img(icons[icon].pill, 18), category)),
            h(
                "div",
                {
                    display: "block", marginTop: 22, width: 680, fontSize: size, fontWeight: 700, lineHeight: 1.05,
                    letterSpacing: -0.025 * size, lineClamp: 2,
                },
                title,
            ),
            description
                ? h(
                      "div",
                      { display: "block", marginTop: 20, width: 640, fontSize: 24, lineHeight: 1.4, color: "#a1a1aa", lineClamp: 3 },
                      description,
                  )
                : null,
            h(
                "div",
                { display: "flex", alignItems: "center", gap: 12, marginTop: "auto" },
                badges.map(({ label, src }) => h("div", pillStyle, img(src, 17), label)),
                h(
                    "div",
                    { display: "flex", marginLeft: "auto", fontSize: 20, fontWeight: 500, color: "#a1a1aa" },
                    // Shortened in code: Satori's overflow clipping leaves a visible box behind the text.
                    shortUrl(slug),
                ),
            ),
        ),
    );
}

async function renderCards(cards) {
    const { ImageResponse } = await import("next/dist/compiled/@vercel/og/index.node.js");
    const assets = await loadAssets();
    for (const item of cards) {
        const response = new ImageResponse(card(item, assets), { width: WIDTH, height: HEIGHT, fonts: assets.fonts });
        await writeFile(path.join(OG_DIR, `${item.slug}.png`), Buffer.from(await response.arrayBuffer()));
    }
    return cards.length;
}

// ---------------------------------------------------------------- entry points

if (!isMainThread) {
    renderCards(workerData.cards).then(
        (count) => parentPort.postMessage({ count }),
        (error) => parentPort.postMessage({ error: error.stack ?? String(error) }),
    );
} else {
    const started = Date.now();
    const cards = await collectCards();
    if (cards.length === 0) {
        console.log("tool-og-images: no pages reference /og/<slug>.png; nothing to render");
    } else {
        await mkdir(OG_DIR, { recursive: true });
        const workers = Math.max(1, Math.min(availableParallelism(), 6, cards.length));
        const chunks = Array.from({ length: workers }, (_, i) => cards.filter((_, index) => index % workers === i));
        const counts = await Promise.all(
            chunks.map(
                (chunk) =>
                    new Promise((resolve, reject) => {
                        const worker = new Worker(fileURLToPath(import.meta.url), { workerData: { cards: chunk } });
                        worker.once("message", (message) => (message.error ? reject(new Error(message.error)) : resolve(message.count)));
                        worker.once("error", reject);
                    }),
            ),
        );
        const total = counts.reduce((sum, count) => sum + count, 0);
        console.log(`tool-og-images: wrote ${total} images to out/og with ${workers} workers in ${((Date.now() - started) / 1000).toFixed(1)}s`);
    }
}
