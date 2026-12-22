import { VideoThumbnailGridPage } from "@/components/tools/video-thumbnail-grid";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-thumbnail-grid");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VideoThumbnailGridPage />}>
            <ToolHelp path="/video-thumbnail-grid" />
        </ToolPageShell>
    );
}
