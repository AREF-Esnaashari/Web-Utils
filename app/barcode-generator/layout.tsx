import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/barcode-generator",
    title: "Barcode Generator",
    description:
        "Generate Code 128, EAN-13, EAN-8, UPC-A, Code 39, and ITF-14 barcodes with automatic GS1 check digit calculation and crisp SVG, PNG, or WebP download in your browser. Nothing is uploaded.",
    keywords: [
        "barcode generator",
        "code 128 generator",
        "ean 13 barcode generator",
        "upc a barcode generator",
        "ean 8 generator",
        "code 39 barcode",
        "itf 14 barcode",
        "svg barcode",
        "business tool",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Supports Code 128 (Auto B/C), EAN-13, EAN-8, UPC-A, Code 39 (with optional Mod-43), and ITF-14",
        "Computes and validates GS1 Mod-10 check digits automatically",
        "Configurable bar width, bar height, quiet zone, font size, colors, and transparent background",
        "Live vector SVG preview with SVG, 2x PNG, and 2x WebP download",
        "Runs 100% in your browser — barcode values never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
