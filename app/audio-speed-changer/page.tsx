import { AudioSpeedChangerPage } from "@/components/tools/audio-speed-changer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-speed-changer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AudioSpeedChangerPage />}>
            <ToolHelp path="/audio-speed-changer" />
        </ToolPageShell>
    );
}
