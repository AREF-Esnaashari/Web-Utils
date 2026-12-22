import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/upc-a-barcode",
    title: "UPC A Barcode Generator",
    description: "Generate a scannable UPC-A barcode, calculate or verify the check digit and download SVG or PNG. Free, private and runs in your browser with no signup.",
    keywords: [
        "upc a barcode",
        "upc",
        "a",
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
        "Calculates the check digit from 11 digits",
        "Verifies 12-digit UPC-A codes and shows the correct check digit",
        "Explains the number system digit and EAN-13 equivalent",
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
