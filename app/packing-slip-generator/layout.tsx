import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/packing-slip-generator",
    title: "Packing Slip Generator",
    description: "Make a packing slip with SKUs and ordered, shipped and backordered quantities, no prices. Print or download. Free and private.",
    keywords: [
        "packing slip generator",
        "packing",
        "slip",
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
        "SKU, ordered and shipped quantities",
        "Backordered count per line and in total",
        "No prices shown",
        "Packed by and received by signature lines",
        "Print or save as PDF, HTML and CSV download",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
