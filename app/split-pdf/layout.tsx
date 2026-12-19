import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/split-pdf",
    title: "Split PDF",
    description: "Save every page of a PDF as its own file, packed in a zip. Nothing is uploaded.",
    keywords: ["split pdf", "extract pdf pages", "pdf splitter", "split pdf online", "pdf to zip"],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Split a PDF into one file per page",
        "Download pages as a zip",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
