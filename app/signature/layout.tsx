import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/signature",
    title: "Digital Signature – Sign & Verify Files Online",
    description: "Generate a key pair, digitally sign text or files, and verify signatures with ECDSA, Ed25519 or RSA-PSS. Uses the browser's Web Crypto API; keys and files never leave your device.",
    keywords: [
        "digital signature online",
        "sign file online",
        "verify signature",
        "ecdsa sign verify",
        "ed25519 online",
        "rsa-pss signature",
        "generate key pair",
        "pem public key",
        "web crypto",
    ],
    applicationCategory: "SecurityApplication",
    featureList: [
        "ECDSA P-256, ECDSA P-384, Ed25519 and RSA-PSS key pairs",
        "Sign text or any file",
        "Verify a signature against a public key",
        "PEM key import and export with SHA-256 fingerprint",
        "Runs entirely client-side with Web Crypto",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
