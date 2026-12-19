import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/graphql-formatter",
    title: "Graphql Formatter",
    description:
        "Format, prettify, validate, or minify GraphQL queries, mutations, fragments, and SDL schemas in your browser. Free, private, runs 100% client-side with no uploads.",
    keywords: [
        "graphql formatter",
        "graphql beautifier",
        "graphql prettifier",
        "graphql minifier",
        "format graphql query",
        "graphql schema formatter",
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
        "Format GraphQL queries, mutations, subscriptions, fragments, and SDL schemas",
        "Minify GraphQL documents while preserving string literals, block strings, and tokens",
        "Configure 2-space, 4-space, or tab indentation and 60–120 column line widths",
        "Report exact line and column positions on GraphQL syntax errors",
        "Copy formatted output or download a .graphql file — everything stays on your device",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
