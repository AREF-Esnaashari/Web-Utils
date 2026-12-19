import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/merge-pdf",
    title: "Merge PDF",
    description: "Combine PDF files in the order you pick. Nothing is uploaded. Free, private, runs in your browser.",
    keywords: ["merge pdf", "combine pdf", "join pdf files", "pdf merger online", "merge pdf no upload"],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Combine multiple PDF files in the order you choose",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Download a single merged PDF",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
