import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/facebook-cover-image",
    title: "Facebook Cover Image",
    description:
        "Create or crop Facebook profile, page, group and event cover images to exact pixel dimensions (851 × 315, 1640 × 624, 1640 × 856, 1920 × 1005) with mobile safe-zone guides. Runs 100% in your browser with no file uploads.",
    keywords: [
        "facebook cover image",
        "facebook cover maker",
        "facebook banner resizer",
        "851x315 cover",
        "facebook page cover",
        "facebook group cover",
        "facebook event cover",
        "social media image",
        "safe zone preview",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "MultimediaApplication",
    featureList: [
        "Exact pixel presets for Facebook Profile/Page (851 × 315), Page HD (1640 × 624), Group (1640 × 856) and Event (1920 × 1005) covers",
        "Interactive drag-to-pan, zoom, cover/contain framing and blurred backdrop",
        "Live mobile crop and profile avatar safe-zone overlay",
        "Custom solid/gradient themes, tint scrim and text overlay",
        "Export as PNG, JPEG or WebP at 1× or 2× scale directly in your browser",
        "Runs entirely in your browser — files never leave your device",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
