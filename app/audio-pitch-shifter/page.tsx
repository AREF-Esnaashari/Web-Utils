import { AudioPitchShifterPage } from "@/components/tools/audio-pitch-shifter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-pitch-shifter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AudioPitchShifterPage />}>
            <ToolHelp path="/audio-pitch-shifter" />
        </ToolPageShell>
    );
}
