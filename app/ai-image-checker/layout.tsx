import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/ai-image-checker",
    title: "AI Image Checker – Content Credentials & AI Metadata Viewer",
    description: "Check if an image carries AI-generation metadata: C2PA Content Credentials, the IPTC digital source type, Stable Diffusion, ComfyUI and other generator parameters, and EXIF generator names. Runs in your browser; nothing is uploaded.",
    keywords: [
        "ai image checker",
        "is this image ai generated",
        "c2pa viewer",
        "content credentials checker",
        "ai metadata viewer",
        "stable diffusion png info",
        "digital source type",
        "ai image detector metadata",
    ],
    applicationCategory: "MultimediaApplication",
    featureList: [
        "Detects C2PA Content Credentials manifests in JPEG, PNG and WebP",
        "Reads the IPTC DigitalSourceType (trainedAlgorithmicMedia and related values)",
        "Finds Stable Diffusion, ComfyUI, InvokeAI and NovelAI generation parameters",
        "Names known AI generators found in XMP and EXIF",
        "Shows the raw XMP and PNG text metadata",
        "Runs entirely client-side",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
