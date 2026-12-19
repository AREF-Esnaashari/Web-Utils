import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/cursive-text-generator",
    title: "Cursive Text Generator",
    description:
        "Convert plain text into Unicode cursive and calligraphic script styles (Script, Bold Script, Italic Serif, Bold Italic, Gothic Fraktur) to copy and paste anywhere. Free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "cursive text generator",
        "unicode cursive font",
        "fancy cursive text",
        "script text converter",
        "copy paste cursive text",
        "calligraphy text generator",
        "social media font",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Convert plain ASCII text to Unicode Script, Bold Script, Italic Serif, Bold Italic, and Gothic Fraktur",
        "Customize letter case (preserve, Title Case, lowercase, UPPERCASE) and bold digits",
        "Compare all six calligraphic styles live and copy any variant with one click",
        "Download converted output as a UTF-8 .txt file",
        "Runs entirely in your browser — text never leaves your device",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
