import { VideoLooperPage } from "@/components/tools/video-looper";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-looper");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VideoLooperPage />}>
            <ToolHelp path="/video-looper" />
        </ToolPageShell>
    );
}
