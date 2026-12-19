import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/password",
    title: "Advanced Password Generator & Checker",
    description: "Generate highly secure passwords and check their strength against leaked databases using high-performance Rust WebAssembly. Ensure your digital safety client-side.",
    keywords: ["password generator", "password strength checker", "secure password", "leaked password check", "wasm", "rust webassembly", "client side security"],
    applicationCategory: "SecurityApplication",
    featureList: [
        "Generate strong passwords in this browser",
        "Check strength against leaked password lists",
        "Uses WebAssembly on this device",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
