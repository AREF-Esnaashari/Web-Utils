import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/password-generator",
    title: "Password Generator",
    description:
        "Generate strong random passwords and memorable Diceware passphrases locally in your browser using Web Crypto (crypto.getRandomValues). Customize length, symbols, ambiguous exclusion, and batch export without uploading anything.",
    keywords: [
        "password generator",
        "random password generator",
        "passphrase generator",
        "strong password generator",
        "crypto password generator",
        "diceware passphrase",
        "security tool",
        "privacy utility",
        "client-side crypto",
        "free online tool",
        "no signup",
        "web utils",
    ],
    applicationCategory: "SecurityApplication",
    featureList: [
        "Unbiased Web Crypto CSPRNG (crypto.getRandomValues) with rejection sampling and Fisher-Yates shuffle",
        "Random character mode (4–128 chars) and 256-word Diceware passphrase mode (3–12 words)",
        "Configurable uppercase, lowercase, numbers, custom symbols, ambiguous character exclusion (0/O/1/l/I), and custom exclusions",
        "Real-time entropy bits, strength meter, crack-time estimate, batch generation (up to 50), and .txt/.csv/.json downloads",
        "Runs 100% locally in your browser — passwords are never uploaded or saved",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
