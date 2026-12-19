import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/stopwatch",
    title: "Stopwatch",
    description:
        "Online stopwatch with millisecond precision: start, stop, reset and record lap times. Free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "stopwatch",
        "online stopwatch",
        "stopwatch online free",
        "lap timer",
        "millisecond timer",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Start, stop and reset with millisecond precision",
        "Record lap times with split and total times, and copy them",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
