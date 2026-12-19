import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/ip-range-to-cidr",
    title: "IP Range To CIDR",
    description: "Convert an IPv4 start–end range into the smallest set of CIDR blocks that covers it. Free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "ip range to cidr",
        "cidr converter",
        "ip range converter",
        "ipv4 range to cidr",
        "cidr calculator",
        "developer tool",
        "online dev utility",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Convert an IPv4 start–end range to the fewest CIDR blocks that cover it",
        "Copy a single block or download all CIDR blocks as text",
        "Clear errors for invalid addresses or a start after the end",
        "Runs entirely in your browser — addresses never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
