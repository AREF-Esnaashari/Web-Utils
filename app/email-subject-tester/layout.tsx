import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/email-subject-tester",
    title: "Email Subject Tester",
    description: "Score an email subject line for length, truncation, spam words, caps, punctuation and emoji. Free, private and runs in your browser.",
    keywords: [
        "email subject tester",
        "email",
        "subject",
        "tester",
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
        "Score and grade",
        "Mobile and desktop truncation",
        "Spam phrase and caps checks",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
