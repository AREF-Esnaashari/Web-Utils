import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/extract-emails",
    title: "Extract Emails",
    description: "Pull every email address out of text, remove duplicates and copy or download the clean list. Runs entirely in your browser, nothing is uploaded.",
    keywords: [
        "extract emails",
        "email extractor",
        "find email addresses",
        "email list",
        "text utility",
        "online text tool",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Extract email addresses from pasted text",
        "Remove duplicates, lowercase and sort the results",
        "Copy the list or download it as a .txt file",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
