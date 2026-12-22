import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/permutation-combination",
    title: "Permutation and Combination Calculator",
    description: "Calculate nPr, nCr and arrangements with repetition exactly, even for large n. Free and runs in your browser.",
    keywords: [
        "permutation combination",
        "permutation",
        "combination",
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
        "Calculate nPr, nCr and arrangements with repetition exactly, even for large n.",
        "Updates as you type",
        "Runs entirely in your browser",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
