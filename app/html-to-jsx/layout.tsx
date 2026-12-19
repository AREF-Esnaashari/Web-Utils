import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/html-to-jsx",
    title: "HTML to JSX Converter",
    description: "Convert HTML markup to JSX in this tab. class becomes className and void elements self-close. Nothing is uploaded.",
    keywords: [
        "html to jsx",
        "html to react",
        "jsx converter",
        "convert html to jsx",
        "react jsx",
        "className converter",
        "developer tool",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Convert HTML tags and attributes to JSX",
        "Rename class attributes to className",
        "Self-close void elements such as br, hr and img",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
