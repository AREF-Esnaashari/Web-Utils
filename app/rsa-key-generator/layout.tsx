import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/rsa-key-generator",
    title: "RSA Key Generator",
    description: "RSA Key Generator runs in your browser. Files stay on this device. Free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "rsa key generator",
        "rsa",
        "key",
        "generator",
        "security tool",
        "privacy utility",
        "client-side crypto",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "SecurityApplication",
    featureList: [
        "Generate RSA public/private key pairs (2048, 3072 or 4096-bit) in PEM",
        "Generate with one click",
        "Runs entirely in your browser",
        "Inputs never leave your device",
        "Free, no signup"
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
