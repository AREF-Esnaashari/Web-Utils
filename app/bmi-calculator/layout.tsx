import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/bmi-calculator",
    title: "BMI Calculator",
    description: "Calculate adult body mass index in metric or imperial units with the WHO weight category and your healthy weight range. Free, private and runs in your browser with no signup.",
    keywords: [
        "bmi calculator",
        "bmi",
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
        "Metric (kg, cm) and imperial (lb, ft, in)",
        "WHO adult BMI categories",
        "Healthy weight range for your height",
        "BMI Prime and weight to target",
        "Runs entirely in your browser",
        "Inputs never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
