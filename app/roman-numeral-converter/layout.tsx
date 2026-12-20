import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/roman-numeral-converter",
    title: "Roman Numeral Converter",
    description: "Convert numbers to Roman numerals and Roman numerals to numbers (1 to 3999). Strict checking, instant results, free and private in your browser.",
    keywords: [
        "roman numeral converter",
        "roman numerals to numbers",
        "number to roman numerals",
        "roman numeral translator",
        "what year is mmxxiv",
        "free online tool",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Convert numbers from 1 to 3999 to Roman numerals",
        "Convert Roman numerals to numbers, in any letter case",
        "Detects the direction from what you type",
        "Rejects non-standard forms like IIII and shows the correct spelling",
        "Runs in your browser; nothing is uploaded",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
