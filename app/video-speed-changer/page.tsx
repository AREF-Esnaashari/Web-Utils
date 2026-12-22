import { VideoSpeedChangerPage } from "@/components/tools/video-speed-changer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-speed-changer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VideoSpeedChangerPage />}>
            <ToolHelp path="/video-speed-changer" />
        </ToolPageShell>
    );
}
