import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/encrypt-file",
    title: "Encrypt File",
    description:
        "Encrypt any file locally in your browser with AES-256-GCM and a PBKDF2-HMAC-SHA-256 key derived from your passphrase. Verify or decrypt .enc files in memory without uploading anything.",
    keywords: [
        "encrypt file",
        "file encryption online",
        "aes 256 gcm file encrypt",
        "password protect file",
        "client side file encryption",
        "web crypto file encryptor",
        "security tool",
        "privacy utility",
        "free online tool",
        "no signup",
        "web utils",
    ],
    applicationCategory: "SecurityApplication",
    featureList: [
        "Authenticated AES-256-GCM binary file encryption via Web Crypto with PBKDF2-HMAC-SHA-256 (300,000 or 600,000 iterations)",
        "Built-in passphrase strength checker and random passphrase generator",
        "Header AAD authentication with optional filename/MIME scrubbing and plaintext SHA-256 verification",
        "Includes local Verify / Decrypt .enc tab to test recovery before sharing",
        "Runs 100% locally in your browser — files and passphrases never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
