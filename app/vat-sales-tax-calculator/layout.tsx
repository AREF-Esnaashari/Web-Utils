import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/vat-sales-tax-calculator",
    title: "VAT and Sales Tax Calculator",
    description: "Add VAT or sales tax to a net price, or remove it from a gross price. Free, private and runs in your browser with no signup.",
    keywords: [
        "vat sales tax calculator",
        "vat",
        "sales",
        "tax",
        "calculator",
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
        "Add or remove tax",
        "Net, tax and gross amounts",
        "Any tax rate",
        "Runs entirely in your browser",
        "Inputs never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
