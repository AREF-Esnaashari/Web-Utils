import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/ohms-law",
    title: "Ohm's Law Calculator",
    description: "Enter any two of voltage, current, resistance and power to calculate the other two with Ohm's law. Free, private and runs in your browser with no signup.",
    keywords: [
        "ohms law",
        "ohms",
        "law",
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
        "Solve from any two of V, I, R and P",
        "Automatic SI prefixes (mA, kΩ, µW)",
        "Power formula included",
        "Formulas shown",
        "Runs entirely in your browser",
        "Inputs never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
