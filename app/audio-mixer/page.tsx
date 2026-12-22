import { AudioMixerPage } from "@/components/tools/audio-mixer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-mixer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AudioMixerPage />}>
            <ToolHelp path="/audio-mixer" />
        </ToolPageShell>
    );
}
