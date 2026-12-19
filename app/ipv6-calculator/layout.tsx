import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/ipv6-calculator",
    title: "IPV6 Calculator",
    description: "Calculate IPv6 subnets in your browser: network address, address range, mask, wildcard and total addresses. Nothing leaves this device.",
    keywords: [
        "ipv6 calculator",
        "ipv6 subnet calculator",
        "ipv6",
        "subnet",
        "cidr",
        "network address",
        "developer tool",
        "browser code tool",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Parse IPv6 addresses with an optional prefix length",
        "Show compressed and expanded address forms",
        "Calculate the network, first and last address, mask and wildcard",
        "Count the addresses in the subnet and identify the address type",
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
