import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/code-visualizer",
    title: "Code Visualizer — Step-by-Step Code Debugger",
    description: "Step through JavaScript or Python line by line and watch variables, the call stack, and heap objects update live — a Python-Tutor-style execution visualizer that runs entirely in your browser.",
    keywords: [
        "code visualizer",
        "code execution visualizer",
        "step through code",
        "python tutor alternative",
        "javascript debugger online",
        "python debugger online",
        "visualize code execution",
        "call stack visualizer",
        "variable tracer",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Step-by-step execution for JavaScript and Python",
        "Live call stack and variable frames",
        "Visual heap diagram with reference arrows, Python-Tutor style",
        "Play/pause/step/scrub playback controls",
        "Runs entirely client-side — no upload",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
