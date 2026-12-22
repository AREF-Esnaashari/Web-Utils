import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/sip-calculator",
    title: "SIP Calculator",
    description: "Estimate the future value of a monthly systematic investment plan. Free, private and runs in your browser with no signup.",
    keywords: [
        "sip calculator",
        "sip",
        "calculator",
        "business tool",
        "finance calculator",
        "invoice helper",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Future value",
        "Amount invested and estimated returns",
        "Monthly compounding",
        "Runs entirely in your browser",
        "Inputs never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
