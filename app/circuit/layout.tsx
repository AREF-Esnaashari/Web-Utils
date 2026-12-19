import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/circuit",
    title: "Circuit Simulator",
    description: "Build circuits with batteries, resistors, bulbs, LEDs, switches and capacitors, and see voltages and currents live. Free circuit simulator in your browser.",
    keywords: ["circuit simulator", "online circuit simulator", "electronics simulator", "ohm's law calculator", "led resistor circuit", "rc circuit simulator", "voltage divider", "electric circuit builder"],
    applicationCategory: "EducationalApplication",
    featureList: [
        "Place batteries, resistors, bulbs, LEDs, switches and capacitors",
        "See voltages and currents live",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
