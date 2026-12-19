import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/csv-viewer",
    title: "CSV Viewer & Editor",
    description: "Open CSV files as a sortable, editable table, then copy or download the result. Free online CSV viewer and editor that runs in your browser.",
    keywords: [
        "csv viewer",
        "csv formatter",
        "csv preview",
        "csv online",
        "online viewer",
        "syntax highlighting",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Format and preview CSV in this browser",
        "Syntax highlighting",
        "Nothing is uploaded",
        "Free, no signup",
        "Runs entirely client-side",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
