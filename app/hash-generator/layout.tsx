import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/hash-generator",
    title: "Hash Generator",
    description: "Hash text with SHA-1, SHA-256, SHA-384 or SHA-512 in this browser. Nothing is uploaded.",
    keywords: ["hash generator", "sha256 hash", "sha1 hash", "sha512 hash", "text hash online"],
    applicationCategory: "SecurityApplication",
    featureList: [
        "SHA-1, SHA-256, SHA-384 and SHA-512",
        "Hashes text with Web Crypto",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
