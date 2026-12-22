import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/semver-calculator",
    title: "Semver Calculator",
    description: "Semver Calculator runs in your browser. Files stay on this device. Free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "semver calculator",
        "semver",
        "calculator",
        "developer tool",
        "online dev utility",
        "browser code tool",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Sort and compare versions and check which satisfy a range like ^1.2.0",
        "Updates as you type",
        "Runs entirely in your browser",
        "Inputs never leave your device",
        "Free, no signup"
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
