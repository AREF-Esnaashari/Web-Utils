import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/rotate-pdf",
    title: "Rotate PDF",
    description: "Turn every page 90, 180 or 270 degrees and download a new PDF. Nothing is uploaded.",
    keywords: ["rotate pdf", "pdf rotate 90", "turn pdf pages", "rotate pdf online"],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Rotate every page 90, 180 or 270 degrees",
        "Download a new PDF",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
