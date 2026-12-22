import { AudioToWavPage } from "@/components/tools/audio-to-wav";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-to-wav");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AudioToWavPage />}>
            <ToolHelp path="/audio-to-wav" />
        </ToolPageShell>
    );
}
