import type { Metadata } from "next";
import { TOOLS } from "@/lib/constants/tools";
import type { OgIconName } from "@/lib/og/icons";

/**
 * Per-tool Open Graph images.
 *
 * Images live at /og/<slug>.png and are rendered during `next build` by the static route
 * app/og/[image]/route.tsx, so every host that runs the build serves them (Vercel only deploys
 * what `next build` itself outputs). The cards come from one registry, TOOL_OG_CARDS, and the
 * metadata helpers below attach an image only for slugs in it, so no page can point at a
 * missing image.
 */

export const TOOL_OG_IMAGE_WIDTH = 1200;
export const TOOL_OG_IMAGE_HEIGHT = 630;

export type ToolOgCard = {
    slug: string;
    title: string;
    description: string;
    category: string;
    icon: OgIconName;
};

/** Tool category → [icon, label] shown on the card. Covers catalog and core-tool categories. */
const CATEGORY_STYLE: Record<string, [OgIconName, string]> = {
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
    crypto: ["lock", "Security tools"],
    files: ["folder-archive", "File tools"],
    formats: ["file-text", "Format tools"],
    media: ["video", "Media tools"],
    video: ["video", "Video tools"],
    time: ["clock", "Time tools"],
};
const DEFAULT_STYLE: [OgIconName, string] = ["wrench", "Web Utils tool"];

/** The catalog's placeholder description ("X runs in your browser. Files stay on this device."). */
const PLACEHOLDER_RE = /runs in your browser\. Files stay on this device\.?$/;
const FALLBACK_DESCRIPTION = "Free, private and fast. It runs in your browser, so your files never leave this device.";

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function styleFor(slug: string, category: string): [OgIconName, string] {
    if (/video|gif|mp4|webm/.test(slug)) return CATEGORY_STYLE.video;
    return CATEGORY_STYLE[category] ?? DEFAULT_STYLE;
}

function buildCards(): Map<string, ToolOgCard> {
    const cards = new Map<string, ToolOgCard>();
    for (const tool of TOOLS) {
        const slug = tool.href.slice(1);
        if (!SLUG_RE.test(slug) || cards.has(slug)) continue;
        const [icon, category] = styleFor(slug, tool.category);
        const description = PLACEHOLDER_RE.test(tool.description) ? FALLBACK_DESCRIPTION : tool.description;
        cards.set(slug, { slug, title: tool.name, description, category, icon });
    }
    return cards;
}

let cards: Map<string, ToolOgCard> | undefined;

/** Every tool that has an Open Graph card, by slug. */
export function toolOgCards(): Map<string, ToolOgCard> {
    cards ??= buildCards();
    return cards;
}

/** `/og/<slug>.png` for a tool path such as `/bold-text-generator`, or null when it has no card. */
export function toolOgImagePath(path: string): string | null {
    const slug = path.startsWith("/") ? path.slice(1) : path;
    return toolOgCards().has(slug) ? `/og/${slug}.png` : null;
}

type OgImages = NonNullable<NonNullable<Metadata["openGraph"]>["images"]>;

/** openGraph/twitter `images` for a tool page, or undefined when the path has no card. */
export function toolOgImages(path: string, title: string): OgImages | undefined {
    const url = toolOgImagePath(path);
    if (!url) return undefined;
    return [{ url, width: TOOL_OG_IMAGE_WIDTH, height: TOOL_OG_IMAGE_HEIGHT, alt: `${title} — Web Utils`, type: "image/png" }];
}
