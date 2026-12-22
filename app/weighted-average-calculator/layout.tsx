import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/weighted-average-calculator",
    title: "Weighted Average Calculator",
    description: "Calculate the weighted mean of grades, prices or scores from value and weight pairs, with weights as numbers or percentages. Free, private and runs in your browser with no signup.",
    keywords: [
        "weighted average calculator",
        "weighted",
        "average",
        "calculator",
        "data converter",
        "spreadsheet tool",
        "csv json tool",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "One value, weight pair per line",
        "Weights as numbers or percentages",
        "Sum of weights and products",
        "Compare with the unweighted mean",
        "Runs entirely in your browser",
        "Inputs never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
