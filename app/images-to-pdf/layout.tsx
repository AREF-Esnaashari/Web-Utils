import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/images-to-pdf",
    title: "Images to PDF",
    description: "Put JPG or PNG images on their own pages in one PDF. Nothing is uploaded.",
    keywords: ["images to pdf", "jpg to pdf", "png to pdf", "photo to pdf", "convert images to pdf"],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Turn JPG and PNG images into a PDF",
        "One image per page",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
