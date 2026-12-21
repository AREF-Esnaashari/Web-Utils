import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/mic-camera-test",
    title: "Mic Camera Test",
    description:
        "Test every camera and microphone connected to your device directly in your browser. Inspect exact device names, resolution, FPS, sample rate, live audio levels, and mic playback without uploading anything.",
    keywords: [
        "mic camera test",
        "webcam test",
        "microphone test",
        "camera resolution test",
        "audio level meter",
        "check camera online",
        "free online tool",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "MultimediaApplication",
    featureList: [
        "Lists every connected camera, microphone, and speaker name detected by the browser",
        "Live webcam preview with resolution preset selector, mirror toggle, and snapshot check",
        "Real-time microphone dBFS level meter, clipping indicator, and 10-second playback test clip",
        "Copy or download a full device and stream diagnostic report",
        "Runs 100% locally in your browser — audio and video never leave this device",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
