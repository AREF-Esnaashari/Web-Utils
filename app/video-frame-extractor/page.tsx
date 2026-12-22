import { VideoFrameExtractorPage } from "@/components/tools/video-frame-extractor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-frame-extractor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VideoFrameExtractorPage />}>
            <ToolHelp path="/video-frame-extractor" />
        </ToolPageShell>
    );
}
