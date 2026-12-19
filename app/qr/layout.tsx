import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/qr",
    title: "QR Code Generator",
    description: "Create customizable QR codes for URLs, text, email, phone numbers and Wi-Fi. Generate and download PNG or SVG QR codes privately in your browser.",
    keywords: ["qr code generator", "free qr generator", "wifi qr code", "url qr code", "qr code png", "qr code svg"],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "QR codes for URLs, text, email, phone and Wi-Fi",
        "Download PNG or SVG",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
