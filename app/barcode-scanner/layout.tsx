import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/barcode-scanner",
    title: "Barcode Scanner",
    description:
        "Scan 1D barcodes (EAN-13, EAN-8, UPC-A, UPC-E, Code 128, Code 39, ITF, and Codabar) from your camera, uploaded images, or clipboard paste locally in your browser without uploading anything.",
    keywords: [
        "barcode scanner",
        "online barcode scanner",
        "barcode reader",
        "ean-13 scanner",
        "upc-a scanner",
        "code 128 scanner",
        "webcam barcode scanner",
        "image barcode decoder",
        "free online tool",
        "client-side",
        "no signup",
        "web utils",
    ],
    applicationCategory: "BusinessApplication",
    featureList: [
        "Scans EAN-13, EAN-8, UPC-A, UPC-E, Code 128, Code 39, ITF, and Codabar 1D barcodes",
        "Supports image upload (PNG, JPEG, WebP), drag-and-drop, Ctrl+V clipboard paste, and live camera scanning",
        "Feature-detects native BarcodeDetector API and lazy-loads ZXing decoder locally as needed",
        "Validates GS1 check digits for EAN-13, EAN-8, UPC-A, UPC-E, and ITF-14",
        "Runs 100% locally in your browser — frames and images never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
