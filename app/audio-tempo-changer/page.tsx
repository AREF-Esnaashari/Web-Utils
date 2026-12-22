import { AudioTempoChangerPage } from "@/components/tools/audio-tempo-changer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-tempo-changer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AudioTempoChangerPage />}>
            <ToolHelp path="/audio-tempo-changer" />
        </ToolPageShell>
    );
}
