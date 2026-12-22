import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/decrypt-file",
    title: "Decrypt File",
    description:
        "Decrypt AES-256-GCM encrypted files (.enc WUEF or WU1 text tokens) locally in your browser using PBKDF2-HMAC-SHA-256 key derivation. Inspect headers, verify SHA-256 checksums, and recover original files with zero uploads.",
    keywords: [
        "decrypt file",
        "file decryption online",
        "aes 256 gcm decrypt",
        "unlock enc file",
        "client side file decryption",
        "web crypto decryptor",
        "security tool",
        "privacy utility",
        "free online tool",
        "no signup",
        "web utils",
    ],
    applicationCategory: "SecurityApplication",
    featureList: [
        "Decrypts WUEF v1 authenticated binary (.enc) files and WU1 encrypted text tokens via Web Crypto AES-256-GCM",
        "Inspects encrypted headers before decryption (cipher format, PBKDF2 iterations, stored filename, original size)",
        "Verifies authenticated header AAD and ciphertext integrity with recovered SHA-256 checksums",
        "Supports optional filename override, auto-download toggle, and local UTF-8/image preview",
        "Runs 100% locally in your browser — files and passphrases never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
