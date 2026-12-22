import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/kebab-case",
    title: "Kebab Case Converter",
    description: "Convert words, camelCase or snake_case names to kebab-case, one identifier per line. Free, private and runs entirely in your browser.",
    keywords: [
        "kebab case",
        "kebab",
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
        "Convert phrases and identifiers to kebab-case",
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
