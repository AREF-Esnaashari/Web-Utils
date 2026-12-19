import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/email-list-cleaner",
    title: "Email List Cleaner",
    description:
        "Clean an email list in your browser: extract addresses, remove duplicates and invalid entries, drop role accounts, sort and export. Nothing is uploaded.",
    keywords: [
        "email list cleaner",
        "clean email list",
        "remove duplicate emails",
        "email deduplicator",
        "email validator",
        "email extractor",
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
        "Extract and validate email addresses from pasted text",
        "Remove duplicates and invalid entries",
        "Optionally drop role addresses such as info@ or support@",
        "Lowercase addresses, sort the list, then copy or download it",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
