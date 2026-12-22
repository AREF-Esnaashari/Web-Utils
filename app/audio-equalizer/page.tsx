import { AudioEqualizerPage } from "@/components/tools/audio-equalizer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-equalizer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AudioEqualizerPage />}>
            <ToolHelp path="/audio-equalizer" />
        </ToolPageShell>
    );
}
