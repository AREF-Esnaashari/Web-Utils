import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/ean-13-barcode",
    title: "EAN 13 Barcode Generator",
    description: "Generate a scannable EAN-13 barcode, calculate or verify the GS1 check digit and download SVG or PNG. Free, private and runs in your browser with no signup.",
    keywords: [
        "ean 13 barcode",
        "ean",
        "13",
        "barcode",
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
        "Calculates the GS1 check digit from 12 digits",
        "Verifies 13-digit codes and shows the correct check digit",
        "Shows the GS1 prefix and UPC-A equivalent",
        "Adjustable bar width, height and colours",
        "Download as SVG or high-resolution PNG",
        "Runs entirely in your browser, nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
