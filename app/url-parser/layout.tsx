import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/url-parser",
    title: "URL Parser",
    description:
        "Parse any URL into its scheme, origin, host, hostname, port, path segments, decoded query parameters, and hash fragment in your browser. Free, private, runs 100% client-side with no uploads.",
    keywords: [
        "url parser",
        "parse url online",
        "url query string parser",
        "url breakdown",
        "url inspector",
        "query parameter parser",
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
        "Split URLs into protocol, origin, host, hostname, port, path segments, query parameters, and fragment",
        "Decode and edit or remove individual query parameters, including duplicate keys and empty values",
        "Support missing schemes (assume https://), protocol-relative URLs, IPv6 hosts, and strict scheme validation",
        "Copy individual URL parts, copy full JSON breakdown, or download parsed-url.json",
        "Runs entirely in your browser — URLs never leave your device",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
