import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/http-status-codes",
    title: "HTTP Status Codes",
    description: "Look up HTTP status codes by number or name and browse 1xx to 5xx codes in your browser. Nothing is uploaded.",
    keywords: [
        "http status codes",
        "http status code lookup",
        "http response codes",
        "404 not found",
        "500 internal server error",
        "developer tool",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Look up a status code by number, such as 200, 404 or 500",
        "Search status codes by name",
        "Browse codes by 1xx to 5xx category",
        "Copy or download the filtered list",
        "Runs entirely in your browser — nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
