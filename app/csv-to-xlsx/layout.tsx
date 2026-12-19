import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/csv-to-xlsx",
    title: "CSV to Excel",
    description: "Turn a CSV file into an .xlsx workbook in this tab. Nothing is uploaded.",
    keywords: ["csv to xlsx", "csv to excel", "convert csv to spreadsheet"],
    applicationCategory: "BusinessApplication",
    featureList: [
        "Convert CSV to an Excel workbook",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
