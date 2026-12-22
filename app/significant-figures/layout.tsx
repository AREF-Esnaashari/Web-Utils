import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/significant-figures",
    title: "Significant Figures Calculator",
    description: "Count the significant figures in a number, see which digits count, and round to any number of significant figures. Free, private and runs in your browser with no signup.",
    keywords: [
        "significant figures",
        "significant",
        "figures",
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
        "Counts sig figs with standard rules",
        "Flags ambiguous trailing zeros",
        "Rounds to N significant figures",
        "Scientific notation of the result",
        "Runs entirely in your browser",
        "Inputs never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
