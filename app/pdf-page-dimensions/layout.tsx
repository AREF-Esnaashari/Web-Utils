import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/pdf-page-dimensions",
    title: "PDF Page Dimensions",
    description: "Show the width and height of every PDF page in points and millimetres. Spot mixed A4 and Letter pages before printing. Runs in your browser, files stay on this device.",
    keywords: [
        "pdf page dimensions",
        "pdf page size",
        "pdf page size in mm",
        "pdf page size in points",
        "a4 or letter pdf",
        "print setup pdf",
        "pdf tool",
        "no upload pdf",
        "free online tool",
        "client-side",
        "privacy first",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Table of page boxes with width and height in points and millimetres",
        "Detects A3, A4, A5, Letter, Legal and Tabloid pages",
        "Flags mixed page sizes for print setup",
        "Copy the report or download it as CSV",
        "Runs entirely in your browser, nothing is uploaded",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
