import { VideoMergerPage } from "@/components/tools/video-merger";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-merger");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VideoMergerPage />}>
            <ToolHelp path="/video-merger" />
        </ToolPageShell>
    );
}
