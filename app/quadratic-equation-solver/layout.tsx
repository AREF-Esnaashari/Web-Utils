import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/quadratic-equation-solver",
    title: "Quadratic Equation Solver",
    description: "Solve ax² + bx + c = 0 for real or complex roots, with the discriminant and vertex. Free and runs in your browser.",
    keywords: [
        "quadratic equation solver",
        "quadratic",
        "equation",
        "solver",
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
        "Solve ax² + bx + c = 0 for real or complex roots, with the discriminant and vertex.",
        "Updates as you type",
        "Runs entirely in your browser",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
