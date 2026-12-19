import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/classical-ciphers",
    title: "Classical Ciphers",
    description: "Encrypt or decrypt text with classical ciphers such as Caesar and ROT13. Pick a shift, keep punctuation and case intact, and copy the result. Free, private, runs 100% in your browser.",
    keywords: [
        "classical ciphers",
        "classical",
        "ciphers",
        "text utility",
        "online text tool",
        "word text processor",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Caesar shift and ROT13 encryption of pasted text",
        "Choose any shift; values above 26 wrap around",
        "Keeps case, punctuation, digits and spacing intact",
        "Runs entirely in your browser — text never leaves your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
