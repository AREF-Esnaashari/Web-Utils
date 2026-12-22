import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/average-calculator",
    title: "Average Calculator",
    description: "Find the mean, median, mode, range, geometric mean and harmonic mean of a list of numbers. Free, private and runs in your browser with no signup.",
    keywords: [
        "average calculator",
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
        "Mean, median and mode",
        "Sum, count, minimum, maximum and range",
        "Geometric and harmonic mean",
        "Paste comma, space or line separated numbers",
        "Runs entirely in your browser",
        "Inputs never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
