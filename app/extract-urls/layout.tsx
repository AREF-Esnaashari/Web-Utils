import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/extract-urls",
    title: "Extract URLs",
    description: "Pull every link out of text, with options to dedupe, sort, strip query strings or list domains only. Free, private and runs in your browser.",
    keywords: [
        "extract urls",
        "extract",
        "urls",
        "text utility",
        "online text tool",
        "word text processor",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Finds http, https, ftp and www links",
        "Dedupe, sort and strip queries",
        "Copy or download the list",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
