import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/totp-generator",
    title: "TOTP Generator",
    description: "Generate RFC 6238 time-based one-time passwords (2FA codes) and scannable otpauth:// QR codes in your browser using Web Crypto. Free, private, nothing is uploaded.",
    keywords: [
        "totp generator",
        "2fa code generator",
        "otpauth qr code",
        "rfc 6238 totp",
        "authenticator code online",
        "base32 totp",
        "client-side crypto",
        "free online tool",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "SecurityApplication",
    featureList: [
        "Generate 6-digit to 10-digit RFC 6238 TOTP codes with SHA-1, SHA-256, or SHA-512",
        "Live countdown timer with previous and next time-window codes",
        "Parse and build otpauth://totp/ provisioning URIs with live QR code preview",
        "Generate cryptographically random Base32 secrets with Web Crypto",
        "Runs entirely in your browser — secrets never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
