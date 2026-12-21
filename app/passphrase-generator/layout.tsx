import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/passphrase-generator",
    title: "Passphrase Generator",
    description:
        "Generate memorable multi-word Diceware passphrases locally in your browser using Web Crypto (crypto.getRandomValues). Customize word count, separator, word casing, numbers, symbols, and export formats without uploads.",
    keywords: [
        "passphrase generator",
        "diceware passphrase generator",
        "memorable password generator",
        "random word passphrase",
        "xkcd password generator",
        "security tool",
        "privacy utility",
        "client-side crypto",
        "free online tool",
        "no signup",
        "web utils",
    ],
    applicationCategory: "SecurityApplication",
    featureList: [
        "Generates unbiased multi-word passphrases (3–15 words) from a curated 512-word list via crypto.getRandomValues",
        "Configurable separators (-, _, ., space, comma, none) and casing styles (Title, lowercase, UPPERCASE, alternating, random upper)",
        "Optional unique-word sampling, 2-digit numbers, symbols, and batch generation (1–50 passphrases)",
        "Displays exact entropy bits and offline crack-time estimates with .txt, .csv, and .json exports",
        "Runs 100% locally in your browser — passphrases are never uploaded or stored",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
