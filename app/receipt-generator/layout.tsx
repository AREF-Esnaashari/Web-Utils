import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/receipt-generator",
    title: "Receipt Generator",
    description: "Make a payment receipt with items, tax, amount paid, payment method and balance due. Print, PDF or download. Free and private.",
    keywords: [
        "receipt generator",
        "receipt",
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
        "Itemized payment receipt",
        "Amount paid, change given and balance due",
        "Payment method and invoice reference",
        "Print or save as PDF, HTML and CSV download",
        "Runs entirely in your browser, nothing uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
