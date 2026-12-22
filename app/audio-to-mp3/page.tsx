import { AudioToMp3Page } from "@/components/tools/audio-to-mp3";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-to-mp3");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AudioToMp3Page />}>
            <ToolHelp path="/audio-to-mp3" />
        </ToolPageShell>
    );
}
