import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/secret-key-generator",
    title: "Secret Key Generator",
    description:
        "Generate cryptographically random secret keys for JWTs, AES-256 encryption, HMAC signatures, webhooks, sessions, and API tokens in your browser using Web Crypto. Keys never leave your device.",
    keywords: [
        "secret key generator",
        "jwt secret generator",
        "aes 256 key generator",
        "api key generator",
        "webhook secret generator",
        "crypto random key",
        "base64url key generator",
        "hex key generator",
        "security tool",
        "client-side crypto",
        "free online tool",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "SecurityApplication",
    featureList: [
        "Uses browser Web Crypto CSPRNG (crypto.getRandomValues) with unbiased rejection sampling",
        "Supports Hex, Base64, Base64URL, Base32, Base62, unambiguous alphanumeric, and UUID v4 formats",
        "Configurable bit strength (64-bit to 4096-bit / 8–512 bytes), prefixes, grouping, and batch generation",
        "Shows .env snippets, multi-encoding views, and exports to .txt, .env, or .json",
        "Runs 100% locally in your browser — secrets are never uploaded or stored",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
