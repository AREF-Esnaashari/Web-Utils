import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/svg-to-react-component",
    title: "SVG To React Component",
    description: "Convert an SVG file into a typed React component with props spread onto the root <svg>. Free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "svg to react component",
        "svg",
        "to",
        "react",
        "component",
        "design tool",
        "color tool",
        "ui generator",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Convert SVG attributes and inline styles to JSX",
        "TypeScript or JavaScript output",
        "Props spread onto the root <svg>",
        "Runs entirely in your browser",
        "Files and inputs never leave your device",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
