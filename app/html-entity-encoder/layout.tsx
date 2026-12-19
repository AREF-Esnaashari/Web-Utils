import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/html-entity-encoder",
    title: "HTML Entity Encoder",
    description:
        "Convert HTML syntax characters, quotes, and Unicode symbols into named (&amp;, &copy;), decimal (&#38;), or hexadecimal (&#x26;) HTML entities. Free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "html entity encoder",
        "html escape",
        "html character entities",
        "encode html special characters",
        "unicode to html entities",
        "named html entities",
        "numeric character reference",
        "developer tool",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Encode HTML special characters, quotes, and Unicode symbols to named, decimal, or hex entities",
        "Choose character scope: HTML special & non-ASCII, HTML special only, or all characters",
        "Optional quote encoding and preserve-existing-entities mode to avoid double-encoding",
        "Copy encoded output or download as a .txt file with a quick entity reference table",
        "Runs entirely in your browser — text never leaves your device",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
