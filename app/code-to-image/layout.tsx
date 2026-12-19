import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/code-to-image",
    title: "Code To Image",
    description:
        "Convert source code into styled, syntax-highlighted PNG, SVG, WebP, or JPEG images with custom themes, backgrounds, line highlights, and 1x–3x scaling. Free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "code to image",
        "code screenshot generator",
        "syntax highlighted code image",
        "code to png",
        "code to svg",
        "carbon alternative",
        "developer tool",
        "online dev utility",
        "browser code tool",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Render syntax-highlighted source code into crisp PNG, SVG, WebP, or JPEG images",
        "Auto-detect or choose from 20+ languages with 8 curated dark and light themes",
        "Customize canvas backdrops, window styles, font families, padding, radius, and line highlights",
        "Export at 1x, 2x, or 3x scale or copy PNG/SVG directly to clipboard",
        "Runs entirely in your browser — code and files never leave your device",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
