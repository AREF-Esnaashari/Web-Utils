import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/wifi-qr-code",
    title: "WIFI QR Code",
    description:
        "Generate scannable Wi-Fi QR codes and printable guest Wi-Fi sign cards for WPA, WPA2, WPA3, WEP, and open networks in your browser. Credentials never leave your device.",
    keywords: [
        "wifi qr code",
        "wifi qr code generator",
        "guest wifi qr sign",
        "qr code for wifi password",
        "wpa2 wifi qr",
        "printable wifi card",
        "business tool",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Supports WPA/WPA2/WPA3, legacy WEP, Open (nopass), and Hidden SSIDs",
        "Validates IEEE 802.11 32-byte SSID limits, passphrases, and special delimiter escaping",
        "Live crisp vector SVG preview with SVG, PNG, and printable guest Wi-Fi card export",
        "Runs 100% locally in your browser — Wi-Fi passwords never leave this tab",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
