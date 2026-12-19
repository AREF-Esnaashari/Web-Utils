import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/halftone-effect",
    title: "Halftone Effect",
    description: "Turn an image into a halftone dot screen: adjust dot size and screen angle, preview the result and download it as a PNG. Free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "halftone effect",
        "halftone",
        "halftone generator",
        "dot screen",
        "effect",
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
        "Turn an image into a halftone dot screen with adjustable dot size",
        "Rotate the dot grid with an adjustable screen angle",
        "Preview the result and download it as a PNG",
        "Runs entirely in your browser — images never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
