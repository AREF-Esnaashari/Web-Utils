import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/pin-generator",
    title: "Pin Generator",
    description:
        "Generate cryptographically random numeric, hex, and alphanumeric PIN codes locally in your browser using Web Crypto (crypto.getRandomValues). Customize length, grouping, unique-digit rules, weak-pattern avoidance, and batch export without uploads.",
    keywords: [
        "pin generator",
        "random pin generator",
        "4 digit pin generator",
        "6 digit pin generator",
        "numeric passcode generator",
        "security tool",
        "privacy utility",
        "client-side crypto",
        "free online tool",
        "no signup",
        "web utils",
    ],
    applicationCategory: "SecurityApplication",
    featureList: [
        "Generates unbiased 3–32 character PINs via Web Crypto (crypto.getRandomValues) rejection sampling",
        "Supports numeric (0–9), non-zero (1–9), hexadecimal (0–9, A–F), and alphanumeric (0–9, A–Z) pools",
        "Includes presets (4-digit ATM, 6-digit passcode, 8-digit vault, 12-digit recovery), grouping separators, and weak-pattern filtering",
        "Computes exact combination count and entropy bits with batch generation (1–100) and .txt, .csv, and .json export",
        "Runs 100% locally in your browser — PINs are never uploaded or saved",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
