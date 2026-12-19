import { VideoToGifPage } from "@/components/tools/video-to-gif";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VideoToGifPage />}>
            <ToolHelp path="/video-to-gif" />
        </ToolPageShell>
    );
}
