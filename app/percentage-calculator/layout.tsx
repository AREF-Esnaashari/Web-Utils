import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/percentage-calculator",
    title: "Percentage Calculator",
    description: "Find X% of a number, what percent one number is of another, percentage change, increase, decrease and percentage difference. Free, private and runs in your browser with no signup.",
    keywords: [
        "percentage calculator",
        "percentage",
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
        "X% of Y and X is what % of Y",
        "Percentage change, increase and decrease",
        "Symmetric percentage difference",
        "Formula shown for each mode",
        "Runs entirely in your browser",
        "Inputs never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
