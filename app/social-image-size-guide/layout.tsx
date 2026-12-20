import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/social-image-size-guide",
    title: "Social Image Size Guide",
    description: "Recommended image sizes and aspect ratios for Instagram, Facebook, X, LinkedIn, YouTube, Pinterest, TikTok and Threads, and a check of how your image fits each placement. Free and private: runs in your browser, nothing is uploaded.",
    keywords: [
        "social image size guide",
        "social media image sizes",
        "instagram post size",
        "instagram story size",
        "facebook cover size",
        "youtube thumbnail size",
        "linkedin banner size",
        "x header size",
        "pinterest pin size",
        "aspect ratio checker",
        "free online tool",
        "privacy first",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Recommended sizes and aspect ratios for 26 placements on 8 platforms",
        "Filter by platform or search by placement or size",
        "Check how a width × height or a local image fits each placement",
        "Shows the largest centred crop for a different aspect ratio",
        "Runs entirely in your browser; images are never uploaded",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
