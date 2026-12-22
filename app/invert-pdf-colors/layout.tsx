import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/invert-pdf-colors",
    title: "Invert PDF Colors",
    description: "Invert PDF Colors runs in your browser. Files stay on this device. Free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "invert pdf colors",
        "invert",
        "pdf",
        "colors",
        "pdf tool",
        "online pdf",
        "browser pdf editor",
        "no upload pdf",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Invert PDF colours for a dark reading mode or night printing",
        "Updates as you type",
        "Runs entirely in your browser",
        "Inputs never leave your device",
        "Free, no signup"
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
