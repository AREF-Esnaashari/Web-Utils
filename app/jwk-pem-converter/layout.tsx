import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/jwk-pem-converter",
    title: "Jwk PEM Converter",
    description: "Jwk PEM Converter runs in your browser. Files stay on this device. Free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "jwk pem converter",
        "jwk",
        "pem",
        "converter",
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
        "Convert keys between JWK and PEM (RSA, EC and Ed25519)",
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
