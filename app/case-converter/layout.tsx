import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/case-converter",
    title: "Case Converter",
    description: "Switch text between upper, lower, title, camel, snake and kebab case. Nothing is uploaded.",
    keywords: ["case converter", "uppercase converter", "camel case", "snake case", "kebab case"],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Convert upper, lower, title, camel, snake and kebab case",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
