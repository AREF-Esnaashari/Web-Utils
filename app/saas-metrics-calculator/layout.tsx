import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/saas-metrics-calculator",
    title: "SaaS Metrics Calculator",
    description: "Calculate ARR, ARPU, churn, LTV, LTV:CAC and CAC payback for a subscription business. Free, private and runs in your browser with no signup.",
    keywords: [
        "saas metrics calculator",
        "saas",
        "metrics",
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
        "ARR and ARPU",
        "Churn rate and lifetime",
        "LTV, LTV:CAC and CAC payback",
        "Runs entirely in your browser",
        "Inputs never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
