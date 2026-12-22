import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/fuel-cost-calculator",
    title: "Fuel Cost Calculator",
    description: "Work out fuel needed and trip cost from distance, fuel economy and fuel price, and split it between passengers. Free, private and runs in your browser with no signup.",
    keywords: [
        "fuel cost calculator",
        "fuel",
        "cost",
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
        "L/100 km, US MPG and UK MPG",
        "One-way or round trip",
        "Fuel needed and cost per distance",
        "Split the cost per person",
        "Runs entirely in your browser",
        "Inputs never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
