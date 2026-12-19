import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/ascii-table",
    title: "ASCII Table",
    description:
        "Browse all 128 standard 7-bit ASCII characters (0–127) with decimal, hex, octal, binary, C/JS escape sequences, and HTML entities, or look up any character or code. Free, private, runs 100% in your browser.",
    keywords: [
        "ascii table",
        "ascii chart",
        "ascii codes",
        "ascii hex binary",
        "control characters",
        "character code lookup",
        "developer tool",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Complete 0–127 7-bit ASCII reference with decimal, hex, octal, binary, C/JS escapes, and HTML entities",
        "Instant lookup by character, decimal, hex (0x41), binary (0b01000001), octal (0o101), or mnemonic (LF, NUL, ESC)",
        "Filter by Printable, Control, Letters, Digits, or Symbols",
        "Copy individual characters, copy TSV table, or download CSV locally",
        "Runs entirely in your browser — nothing is uploaded",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
