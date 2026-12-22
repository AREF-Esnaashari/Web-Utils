import { AudioFadePage } from "@/components/tools/audio-fade";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-fade");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AudioFadePage />}>
            <ToolHelp path="/audio-fade" />
        </ToolPageShell>
    );
}
