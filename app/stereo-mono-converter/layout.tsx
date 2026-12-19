import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/stereo-mono-converter",
    title: "Stereo Mono Converter",
    description: "Convert stereo or multi-channel WAV audio to mono in your browser. Channels are mixed down evenly and the file never leaves your device.",
    keywords: [
        "stereo to mono",
        "mono converter",
        "stereo mono converter",
        "wav to mono",
        "audio channel mixer",
        "convert stereo to mono",
        "online audio converter",
        "browser audio editor",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "MultimediaApplication",
    featureList: [
        "Mix stereo or multi-channel WAV audio down to a single mono channel",
        "Keeps the original sample rate and 8, 16, 24 or 32-bit PCM depth",
        "Runs entirely in your browser",
        "Files and inputs never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
