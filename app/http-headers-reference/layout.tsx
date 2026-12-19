import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/http-headers-reference",
    title: "HTTP Headers Reference",
    description: "Search common HTTP request and response headers, and paste a header block to validate, normalize and copy it. Free, private, runs 100% in your browser.",
    keywords: [
        "http headers reference",
        "http headers",
        "request headers",
        "response headers",
        "header parser",
        "header validator",
        "developer tool",
        "online dev utility",
        "browser code tool",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Search common request and response headers",
        "Filter headers by direction",
        "Validate and normalize a pasted header block",
        "Copy or download the normalized headers",
        "Runs entirely in your browser",
        "Nothing is uploaded",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
