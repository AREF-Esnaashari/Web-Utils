import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/standard-deviation-calculator",
    title: "Standard Deviation Calculator",
    description: "Calculate sample or population standard deviation, variance, mean, standard error and coefficient of variation of a data set. Free, private and runs in your browser with no signup.",
    keywords: [
        "standard deviation calculator",
        "standard",
        "deviation",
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
        "Sample (n − 1) and population (n)",
        "Variance and sum of squares",
        "Standard error of the mean",
        "Coefficient of variation",
        "Runs entirely in your browser",
        "Inputs never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
