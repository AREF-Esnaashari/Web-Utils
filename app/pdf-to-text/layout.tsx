import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/pdf-to-text",
    title: "PDF To Text",
    description: "Extract text from a PDF in your browser, then copy it or download a .txt file. Nothing is uploaded. Free, private, runs in your browser.",
    keywords: [
        "pdf to text",
        "extract text from pdf",
        "pdf text extractor",
        "pdf to txt online",
        "convert pdf to text",
        "pdf to text no upload",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Extract embedded text from a PDF, page by page",
        "Preview the extracted text, then copy it or download a .txt file",
        "Reports clearly when a scanned or image-based PDF has no embedded text",
        "Runs entirely in your browser — files never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
