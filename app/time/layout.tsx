import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/time",
    title: "Unix Epoch Time Converter",
    description: "Convert Unix timestamps to human-readable dates and vice-versa. A fast, free online time manipulation tool for developers.",
    keywords: ["epoch converter", "unix time", "timestamp converter", "date format", "developer time tool"],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Convert Unix timestamps and readable dates",
        "Local timezone display",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
