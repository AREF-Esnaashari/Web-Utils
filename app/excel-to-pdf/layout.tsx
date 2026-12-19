import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/excel-to-pdf",
    title: "Excel to PDF",
    description: "Print a CSV or Excel sheet as a PDF table. Nothing is uploaded.",
    keywords: ["excel to pdf", "csv to pdf", "spreadsheet to pdf"],
    applicationCategory: "BusinessApplication",
    featureList: [
        "Print a CSV or Excel sheet as a PDF table",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
