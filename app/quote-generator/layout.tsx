import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/quote-generator",
    title: "Quote Generator",
    description: "Build a price quote with line items, discount, tax, shipping and valid-until date. Print, PDF or download. Free, private, no signup.",
    keywords: [
        "quote generator",
        "quote",
        "generator",
        "business tool",
        "finance calculator",
        "invoice helper",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Quote number and valid-until date",
        "Line items with discount, tax and shipping",
        "Customer acceptance signature line",
        "Print or save as PDF, HTML and CSV download",
        "Runs entirely in your browser, nothing uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
