import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/credit-note-generator",
    title: "Credit Note Generator",
    description: "Issue a credit note that references the original invoice, with credited items, tax, reason and total credit. Free and private.",
    keywords: [
        "credit note generator",
        "credit",
        "note",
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
        "References the original invoice number",
        "Credited items with tax",
        "Required reason for the credit",
        "Total credit amount",
        "Print or save as PDF, HTML and CSV download",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
