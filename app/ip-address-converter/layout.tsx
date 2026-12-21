import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/ip-address-converter",
    title: "IP Address Converter",
    description: "Convert IPv4 and IPv6 addresses between dotted decimal, decimal integer, hexadecimal, binary, octal, reverse DNS PTR and IPv4-mapped IPv6 formats. Runs privately in your browser.",
    keywords: [
        "ip address converter",
        "ipv4 to decimal",
        "ipv4 to binary",
        "ipv4 to hex",
        "ipv4 to octal",
        "ipv4 to ipv6",
        "ipv6 expander",
        "ipv6 compressor",
        "ip reverse dns ptr",
        "ip integer converter",
        "free online tool",
        "privacy first",
        "web utils",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Auto-detect IPv4 dotted decimal, decimal integer, hex, binary and octal inputs",
        "Convert IPv6 addresses between compressed, expanded, decimal, hex, binary and PTR forms",
        "Generate IPv4-mapped IPv6, 6to4 prefix and reverse DNS PTR records",
        "Identify embedded IPv4 addresses in mapped, NAT64 and 6to4 IPv6 values",
        "Runs entirely in your browser; nothing is uploaded",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
