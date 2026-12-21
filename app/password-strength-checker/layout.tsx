import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/password-strength-checker",
    title: "Password Strength Checker",
    description:
        "Check password strength, pattern weaknesses (common breaches, leetspeak, keyboard walks, sequences, repeats), effective entropy bits, and brute-force crack times locally in your browser.",
    keywords: [
        "password strength checker",
        "password entropy calculator",
        "password audit online",
        "crack time estimator",
        "security tool",
        "privacy utility",
        "client-side crypto",
        "free online tool",
        "no signup",
        "web utils",
    ],
    applicationCategory: "SecurityApplication",
    featureList: [
        "Detects common passwords, leetspeak dictionary variations, keyboard walks, sequences, repeated characters, years, and personal context overlap",
        "Calculates both raw pool entropy and pattern-penalized effective entropy in bits",
        "Estimates crack times across Online Throttled, Unthrottled, Offline Argon2/bcrypt, and Offline GPU Cluster attack speeds",
        "Runs 100% locally in your browser — entered passwords are never transmitted or stored",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
