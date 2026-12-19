import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/zip-extractor",
    title: "Zip Extractor",
    description: "Unpack a zip archive and download each file locally. Nothing is uploaded.",
    keywords: ["zip extractor", "unzip online", "extract zip", "open zip in browser"],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Unpack a zip archive",
        "Download each file locally",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
