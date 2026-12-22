import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/factorial-calculator",
    title: "Factorial Calculator",
    description: "Calculate n! exactly for whole numbers up to 5000, with digit and trailing-zero counts. Free and runs in your browser.",
    keywords: [
        "factorial calculator",
        "factorial",
        "calculator",
        "online calculator",
        "free calculator",
        "instant math tool",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Calculate n! exactly for whole numbers up to 5000, with digit and trailing-zero counts.",
        "Updates as you type",
        "Runs entirely in your browser",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
