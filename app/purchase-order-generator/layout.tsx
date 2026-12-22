import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/purchase-order-generator",
    title: "Purchase Order Generator",
    description: "Create a purchase order with vendor, ship-to, delivery date, items, tax and PO total. Print, PDF or download. Free and private.",
    keywords: [
        "purchase order generator",
        "purchase",
        "order",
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
        "Buyer, vendor and ship-to addresses",
        "PO number, delivery date and quote reference",
        "Line items with tax, discount and shipping",
        "Authorization signature line",
        "Print or save as PDF, HTML and CSV download",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
