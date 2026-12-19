import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/crypto-recipe-workbench",
    title: "Crypto Recipe Workbench",
    description: "Crypto Recipe Workbench runs in your browser. Files stay on this device. Free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "crypto recipe workbench",
        "crypto",
        "recipe",
        "workbench",
        "security tool",
        "privacy utility",
        "client-side crypto",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "SecurityApplication",
    featureList: [
        "Check hashes, encoding and privacy with Crypto Recipe Workbench",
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
