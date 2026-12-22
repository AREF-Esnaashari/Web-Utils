import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/percentage-change-calculator",
    title: "Percentage Change Calculator",
    description: "Find the percentage increase or decrease between two values, plus the percentage difference. Free and runs in your browser.",
    keywords: [
        "percentage change calculator",
        "percentage",
        "change",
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
        "Find the percentage increase or decrease between two values, plus the percentage difference.",
        "Updates as you type",
        "Runs entirely in your browser",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
