import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/image-color-picker",
    title: "Image Color Picker",
    description: "Pick a hex colour from any image: preview the image, click a pixel, and copy its hex value. Free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "image color picker",
        "image",
        "color",
        "picker",
        "image tool",
        "online image editor",
        "browser image converter",
        "no upload",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "MultimediaApplication",
    featureList: [
        "Preview an image and click any pixel to pick its hex colour",
        "Centre pixel, average colour and dominant colour fallbacks",
        "Copy the hex value with one click",
        "Runs entirely in your browser — images never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
