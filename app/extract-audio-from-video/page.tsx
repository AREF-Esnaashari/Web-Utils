import { ExtractAudioFromVideoPage } from "@/components/tools/extract-audio-from-video";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-audio-from-video");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ExtractAudioFromVideoPage />}>
            <ToolHelp path="/extract-audio-from-video" />
        </ToolPageShell>
    );
}
