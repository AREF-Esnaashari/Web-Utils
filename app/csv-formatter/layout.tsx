import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/csv-formatter",
    title: "CSV Formatter",
    description: "CSV Formatter runs in your browser. Files stay on this device. Free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "csv formatter",
        "csv",
        "formatter",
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
        "Re-format CSV with consistent quoting or as an aligned text table",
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
