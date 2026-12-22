import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/schema-markup-generator",
    title: "Schema Markup Generator",
    description: "Generate valid JSON-LD structured data for articles, products, FAQs, organizations, breadcrumbs and events, with required-field checks. Free, private and runs in your browser.",
    keywords: [
        "schema markup generator",
        "schema",
        "markup",
        "generator",
        "social media tool",
        "marketing utility",
        "link generator",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Article, Product, FAQPage, Organization, BreadcrumbList and Event",
        "Required field and URL validation",
        "Copy or download the JSON-LD script tag",
        "Safe escaping for HTML embedding",
        "Runs entirely in your browser",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
