import { VideoMetadataPage } from "@/components/tools/video-metadata";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-metadata");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VideoMetadataPage />}>
            <ToolHelp path="/video-metadata" />
        </ToolPageShell>
    );
}
