import type { Metadata } from "next";

/**
 * Per-tool Open Graph images.
 *
 * Images live at /og/<slug>.png. They are not committed: `npm run build` renders them into out/og with
 * scripts/generate-tool-og-images.mjs, which reads this og:image back out of the built HTML. So every
 * page that uses these helpers gets an image, rendered from that page's own title and description.
 */

export const TOOL_OG_IMAGE_WIDTH = 1200;
export const TOOL_OG_IMAGE_HEIGHT = 630;

const TOOL_PATH_RE = /^\/[a-z0-9]+(?:-[a-z0-9]+)*$/;

type OgImages = NonNullable<NonNullable<Metadata["openGraph"]>["images"]>;

/** `/og/<slug>.png` for a single-segment tool path such as `/bold-text-generator`, otherwise null. */
export function toolOgImagePath(path: string): string | null {
    return TOOL_PATH_RE.test(path) ? `/og${path}.png` : null;
}

/** openGraph/twitter `images` for a tool page, or undefined when the path is not a tool path. */
export function toolOgImages(path: string, title: string): OgImages | undefined {
    const url = toolOgImagePath(path);
    if (!url) return undefined;
    return [{ url, width: TOOL_OG_IMAGE_WIDTH, height: TOOL_OG_IMAGE_HEIGHT, alt: `${title} — Web Utils`, type: "image/png" }];
}
