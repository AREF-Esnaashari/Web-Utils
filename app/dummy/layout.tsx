import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/dummy",
    title: "Mock Data Generator",
    description: "Generate realistic mock data, JSON payloads, and dummy information for testing and API development.",
    keywords: ["mock data", "dummy data generator", "JSON generator", "fake API data", "test data", "database seeding", "lorem ipsum", "random data"],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Generate mock JSON and dummy files",
        "Choose size and type on this device",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
