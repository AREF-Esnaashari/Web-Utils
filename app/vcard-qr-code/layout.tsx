import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/vcard-qr-code",
    title: "vCard QR Code Generator",
    description: "Turn contact details into a vCard QR code that phones save straight to contacts. Download PNG, SVG or .vcf. Free, private and runs in your browser.",
    keywords: [
        "vcard qr code",
        "vcard",
        "qr",
        "code",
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
        "Name, organisation, job title, phones, email, website, address and note",
        "Standard vCard 3.0 with correct escaping",
        "QR codes up to 271 bytes of contact data",
        "Download PNG, SVG or a .vcf contact file",
        "Custom QR and background colours",
        "Runs entirely in your browser, nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
