import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/linear-regression-calculator",
    title: "Linear Regression Calculator",
    description: "Linear Regression Calculator runs in your browser. Files stay on this device. Free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "linear regression calculator",
        "linear",
        "regression",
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
        "Fit a least-squares line to x, y data and get the equation and R²",
        "Updates as you type",
        "Runs entirely in your browser",
        "Inputs never leave your device",
        "Free, no signup"
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
