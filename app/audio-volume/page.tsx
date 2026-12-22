import { AudioVolumePage } from "@/components/tools/audio-volume";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-volume");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AudioVolumePage />}>
            <ToolHelp path="/audio-volume" />
        </ToolPageShell>
    );
}
