import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/electricity-cost-calculator",
    title: "Electricity Cost Calculator",
    description: "Estimate an appliance's energy use and running cost per day, month and year from its wattage, usage hours and price per kWh. Free, private and runs in your browser with no signup.",
    keywords: [
        "electricity cost calculator",
        "electricity",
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
        "Watts or kilowatts input",
        "kWh per day and per period",
        "Cost per day, month, year and hour",
        "Multiple identical devices",
        "Runs entirely in your browser",
        "Inputs never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
