import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/image-editor",
    title: "Image Editor",
    description: "Crop, resize, rotate, and color-adjust an image, then export it as PNG or JPEG. Runs entirely in your browser, nothing is uploaded.",
    keywords: [
        "image editor",
        "crop image online",
        "resize image online",
        "rotate image online",
        "image filter online",
        "photo editor online",
        "jpeg png converter",
        "browser image editor",
        "free image cropper",
    ],
    applicationCategory: "MultimediaApplication",
    featureList: [
        "Freeform crop with draggable handles",
        "Resize with optional aspect-ratio lock",
        "Rotate in 90° steps and flip horizontally or vertically",
        "Brightness, contrast, saturation, and blur adjustments",
        "Grayscale, sepia, and invert filters",
        "Export as PNG or JPEG with adjustable quality",
        "Runs entirely client-side — no upload",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
