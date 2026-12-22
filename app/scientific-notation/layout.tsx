import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/scientific-notation",
    title: "Scientific Notation Converter",
    description: "Convert numbers between decimal, scientific, E and engineering notation, with SI prefixes and optional rounding to significant figures. Free, private and runs in your browser with no signup.",
    keywords: [
        "scientific notation",
        "scientific",
        "notation",
        "online calculator",
        "free calculator",
        "instant math tool",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Decimal to scientific and back",
        "E notation and engineering notation",
        "SI prefix for the exponent",
        "Round to significant figures",
        "Runs entirely in your browser",
        "Inputs never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
