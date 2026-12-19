import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/sprite-sheet-generator",
    title: "Sprite Sheet Generator",
    description: "Combine multiple images into a single PNG sprite sheet in your browser: automatic or fixed grid columns, padding and margin controls, and a download. Files stay on this device.",
    keywords: [
        "sprite sheet generator",
        "sprite",
        "sheet",
        "generator",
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
        "Combine multiple images into one PNG sprite sheet",
        "Automatic square grid or a fixed column count",
        "Padding per sprite and margin around the sheet",
        "Preview every sprite and the final sheet before downloading",
        "Runs entirely in your browser — images never leave your device",
        "Free, no signup, nothing is uploaded",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
