import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/base64",
    title: "Base64 Encoder",
    description: "Encode or decode UTF-8 text as base64 locally. Nothing is uploaded.",
    keywords: ["base64 encoder", "base64 decoder", "utf-8 base64", "base64 online"],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Encode UTF-8 text as base64",
        "Decode base64 back to text",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
