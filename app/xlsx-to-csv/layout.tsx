import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/xlsx-to-csv",
    title: "Excel to CSV",
    description: "Export every sheet of a workbook as CSV, locally. Nothing is uploaded.",
    keywords: ["xlsx to csv", "excel to csv", "export spreadsheet csv"],
    applicationCategory: "BusinessApplication",
    featureList: [
        "Export every Excel sheet as CSV",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
