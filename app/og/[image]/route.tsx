import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { TOOL_OG_IMAGE_HEIGHT, TOOL_OG_IMAGE_WIDTH, toolOgCards } from "@/lib/og/og-image";
import { ToolOgCardView, loadOgAssets } from "@/lib/og/tool-card";

// One Open Graph image per tool, rendered during `next build` into /og/<slug>.png.
// Being part of the build (not a post-build script) is what gets them deployed on Vercel.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
    return [...toolOgCards().keys()].map((slug) => ({ image: `${slug}.png` }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ image: string }> }) {
    const { image } = await params;
    const card = toolOgCards().get(image.replace(/\.png$/, ""));
    if (!card) notFound();
    const { fonts, logo } = await loadOgAssets();
    return new ImageResponse(<ToolOgCardView card={card} logo={logo} />, {
        width: TOOL_OG_IMAGE_WIDTH,
        height: TOOL_OG_IMAGE_HEIGHT,
        fonts,
    });
}
