import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/rounding-calculator",
    title: "Rounding Calculator",
    description: "Round a number to decimal places, the nearest ten, hundred, thousand or any multiple using half up, banker's rounding, ceiling, floor or truncation. Free, private and runs in your browser with no signup.",
    keywords: [
        "rounding calculator",
        "rounding",
        "calculator",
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
        "Decimal places, place values or any multiple",
        "Seven rounding methods side by side",
        "Exact decimal arithmetic (1.005 rounds correctly)",
        "Shows the rounding difference",
        "Runs entirely in your browser",
        "Inputs never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
