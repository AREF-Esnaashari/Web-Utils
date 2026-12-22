import { VideoVolumeBoosterPage } from "@/components/tools/video-volume-booster";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-volume-booster");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VideoVolumeBoosterPage />}>
            <ToolHelp path="/video-volume-booster" />
        </ToolPageShell>
    );
}
