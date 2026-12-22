import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/proforma-invoice",
    title: "Proforma Invoice",
    description: "Prepare a proforma invoice with seller, buyer, items, tax, shipping and validity date. Print, PDF or download. Free and private.",
    keywords: [
        "proforma invoice",
        "proforma",
        "invoice",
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
        "Seller, buyer and ship-to details",
        "Valid-until date and order reference",
        "Estimated total with discount, tax and shipping",
        "Clear not-a-tax-invoice notice",
        "Print or save as PDF, HTML and CSV download",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
