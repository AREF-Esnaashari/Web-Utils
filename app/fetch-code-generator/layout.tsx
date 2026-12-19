import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/fetch-code-generator",
    title: "Fetch Code Generator",
    description: "Generate JavaScript fetch() code for any URL with a method, headers and body. Copy or download the snippet. Free, private, runs in your browser.",
    keywords: [
        "fetch code generator",
        "javascript fetch generator",
        "fetch api snippet",
        "generate fetch request",
        "http request code",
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
        "Generate fetch() code from a URL, method, headers and body",
        "Supports GET, POST, PUT, PATCH and DELETE",
        "Copy the snippet or download it as a .js file",
        "Runs entirely in your browser",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
