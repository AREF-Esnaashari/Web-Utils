import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/excel-viewer",
    title: "Excel Viewer",
    description: "Open an .xlsx workbook and browse each sheet as a table. Nothing is uploaded.",
    keywords: ["excel viewer", "xlsx viewer", "open excel in browser", "spreadsheet viewer"],
    applicationCategory: "BusinessApplication",
    featureList: [
        "Open .xlsx workbooks as tables",
        "Switch between sheets",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
