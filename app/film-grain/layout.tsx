import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/film-grain",
    title: "Film Grain",
    description: "Film Grain runs in your browser. Files stay on this device. Free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "film grain",
        "film",
        "grain",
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
        "Edit or convert images with Film Grain",
        "Runs entirely in your browser",
        "Files and inputs never leave your device",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
