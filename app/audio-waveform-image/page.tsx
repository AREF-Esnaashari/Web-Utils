import { AudioWaveformImagePage } from "@/components/tools/audio-waveform-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-waveform-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AudioWaveformImagePage />}>
            <ToolHelp path="/audio-waveform-image" />
        </ToolPageShell>
    );
}
