import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/sql-visualization",
    title: "SQL Visualizer",
    description: "Turn CREATE TABLE statements into ER diagrams and SELECT queries into readable execution pipelines, plus SQL formatting.",
    keywords: ["sql visualization", "sql visualizer", "er diagram generator", "database schema diagram", "sql query visualizer", "sql formatter", "foreign key diagram", "database design tool"],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Turn CREATE TABLE into ER diagrams",
        "Visualize SELECT as a readable pipeline",
        "Format SQL in this browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
