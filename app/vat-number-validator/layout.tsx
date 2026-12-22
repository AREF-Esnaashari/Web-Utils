import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/vat-number-validator",
    title: "VAT Number Validator",
    description: "Validate EU, UK, Swiss and Norwegian VAT numbers offline: country prefix, format and official check-digit algorithms, one or many at a time. Free and private.",
    keywords: [
        "vat number validator",
        "vat",
        "number",
        "validator",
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
        "31 countries including all EU states, UK, Switzerland and Norway",
        "Format and check-digit validation",
        "Bulk validation, one number per line",
        "CSV export of results",
        "Works offline, no network lookups",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
