import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/rule-of-72",
    title: "Rule of 72 Calculator",
    description: "Estimate how many years an investment takes to double at a given annual return. Free, private and runs in your browser with no signup.",
    keywords: [
        "rule of 72",
        "rule",
        "of",
        "72",
        "business tool",
        "finance calculator",
        "invoice helper",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Rule of 72 estimate",
        "Exact doubling time",
        "Rule of 114 tripling time",
        "Runs entirely in your browser",
        "Inputs never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
