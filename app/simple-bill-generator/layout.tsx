import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/simple-bill-generator",
    title: "Simple Bill Generator",
    description: "Create a simple itemized bill with discount, tax and amount due. Print, save as PDF or download. Free, private, runs in your browser.",
    keywords: [
        "simple bill generator",
        "simple",
        "bill",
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
        "Itemized lines with quantity and price",
        "Discount and tax percentages",
        "Due date and amount due",
        "Print or save as PDF, HTML and CSV download",
        "Runs entirely in your browser, nothing uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
