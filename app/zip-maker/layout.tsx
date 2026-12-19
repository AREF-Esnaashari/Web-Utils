import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/zip-maker",
    title: "Zip Maker",
    description: "Pack files into a zip archive on this device. Nothing is uploaded.",
    keywords: ["zip maker", "create zip", "zip files online", "compress files zip"],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Pack files into a zip archive",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
