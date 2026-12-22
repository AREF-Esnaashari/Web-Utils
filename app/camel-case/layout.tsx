import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/camel-case",
    title: "Camel Case Converter",
    description: "Convert words, snake_case or kebab-case names to camelCase, one identifier per line. Free, private and runs entirely in your browser.",
    keywords: [
        "camel case",
        "camel",
        "case",
        "text utility",
        "online text tool",
        "word text processor",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Convert phrases and identifiers to camelCase",
        "Splits words at spaces, punctuation, camelCase humps and acronyms",
        "Converts one identifier per line with live output, copy and download",
        "Unicode aware, with an option to remove accents",
        "Runs entirely in your browser; text never leaves your device",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
