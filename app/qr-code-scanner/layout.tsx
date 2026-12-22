import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/qr-code-scanner",
    title: "QR Code Scanner",
    description:
        "Scan QR codes from your camera, uploaded images (PNG, JPEG, WebP, SVG), or clipboard paste directly in your browser. Inspect URLs, Wi-Fi networks, 2FA URIs, and vCards without uploading anything.",
    keywords: [
        "qr code scanner",
        "qr reader online",
        "scan qr code from image",
        "webcam qr scanner",
        "wifi qr decoder",
        "client-side qr scanner",
        "free online tool",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Decodes QR codes from live camera feeds, drag-and-drop image files (PNG, JPEG, WebP, SVG), and Ctrl+V clipboard paste",
        "Feature-detects native BarcodeDetector API and lazy-loads ZXing QRCodeReader fallback (including inverted dark-mode QR codes)",
        "Parses structured QR payloads including URLs, Wi-Fi credentials, otpauth 2FA URIs, vCards, Email, Phone, SMS, Geo, and JSON",
        "Supports optional in-memory session history, one-click copying, and automatic camera cleanup",
        "Runs 100% locally in your browser — images and video frames never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
