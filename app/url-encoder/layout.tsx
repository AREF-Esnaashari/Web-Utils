import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/url-encoder",
    title: "URL Encoder",
    description: "Encode or decode URL components without sending them anywhere.",
    keywords: ["url encoder", "url decoder", "percent encoding", "encodeuri component"],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Encode URL components",
        "Decode percent-encoded text",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
