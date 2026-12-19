import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/api-client",
    title: "API Client – Online HTTP Request Tester",
    description: "Send GET, POST, PUT, PATCH and DELETE requests from your browser, set query params, headers and a JSON or form body, inspect the status, timing, headers and response, and copy the request as cURL.",
    keywords: [
        "api client",
        "online api tester",
        "http request tester",
        "rest client online",
        "test api online",
        "send post request online",
        "curl generator",
        "api request tool",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "GET, POST, PUT, PATCH, DELETE, HEAD and OPTIONS requests",
        "Query parameter and header editors",
        "JSON, plain-text and form-encoded request bodies",
        "Response status, timing, size, headers and pretty-printed JSON",
        "Copy any request as a cURL command",
        "Request history stored only in your browser",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
