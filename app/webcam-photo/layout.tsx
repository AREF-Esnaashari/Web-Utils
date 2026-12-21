import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/webcam-photo",
    title: "Webcam Photo",
    description:
        "Take webcam photos in your browser with camera switching, resolution presets, mirror flip, countdown timer, filters, aspect-ratio cropping, and PNG/JPEG/WebP download. Nothing is uploaded.",
    keywords: [
        "webcam photo",
        "take photo with webcam",
        "online camera booth",
        "webcam snapshot",
        "camera photo filters",
        "free online tool",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "MultimediaApplication",
    featureList: [
        "Select any connected camera by name and choose Auto, 480p, 720p, 1080p, or 4K resolution",
        "Apply live Original, B&W, Sepia, Warm, Cool, and Vivid filters with mirror flip",
        "Centered aspect cropping (Native, 1:1, 4:3, 16:9, 3:4) and optional 3s/5s/10s countdown timer",
        "Download captured photos as PNG, JPEG, or WebP, or copy directly to clipboard",
        "Runs 100% locally in your browser — photos never leave your device",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
