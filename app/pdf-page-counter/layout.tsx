import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/pdf-page-counter",
    title: "PDF Page Counter",
    description: "Count the pages in a PDF and see its file size instantly. Drop a PDF file — free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "pdf page counter",
        "count pdf pages",
        "how many pages in a pdf",
        "pdf page count",
        "pdf file size",
        "pdf",
        "online pdf",
        "no upload pdf",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Count the pages in a PDF file locally in your browser",
        "See each file's size in bytes and a human-readable size",
        "Count several PDFs at once and see combined totals",
        "Copy the page count and size result",
        "Files and inputs never leave your device — nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
