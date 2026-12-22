import { AudioSpectrogramPage } from "@/components/tools/audio-spectrogram";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-spectrogram");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AudioSpectrogramPage />}>
            <ToolHelp path="/audio-spectrogram" />
        </ToolPageShell>
    );
}
