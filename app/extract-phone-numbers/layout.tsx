import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/extract-phone-numbers",
    title: "Extract Phone Numbers",
    description: "Find phone numbers in text, skipping dates and decimals, and export them as a clean list. Free, private and runs in your browser.",
    keywords: [
        "extract phone numbers",
        "extract",
        "phone",
        "numbers",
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
        "7 to 15 digit numbers",
        "Digits-only and international filters",
        "Dedupe by digits",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
