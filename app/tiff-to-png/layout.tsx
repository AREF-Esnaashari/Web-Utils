import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/tiff-to-png",
    title: "TIFF To PNG",
    description:
        "Convert a TIFF (.tif/.tiff) image to PNG in your browser — uncompressed or PackBits, grayscale, RGB or palette, with transparency preserved. Files stay on this device; nothing is uploaded.",
    keywords: [
        "tiff to png",
        "tif to png",
        "TIFF converter",
        "convert TIFF online",
        "image converter",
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
        "Convert TIFF to PNG without uploading the file",
        "Preview the converted PNG before downloading",
        "Preserves transparency (alpha channel)",
        "Supports grayscale, RGB and palette TIFFs (1, 8 or 16-bit)",
        "Runs entirely in your browser — files never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
