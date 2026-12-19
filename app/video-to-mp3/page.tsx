import { VideoToMp3Page } from "@/components/tools/video-to-mp3";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VideoToMp3Page />}>
            <ToolHelp path="/video-to-mp3" />
        </ToolPageShell>
    );
}
