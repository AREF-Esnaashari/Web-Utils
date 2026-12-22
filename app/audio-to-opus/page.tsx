import { AudioToOpusPage } from "@/components/tools/audio-to-opus";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-to-opus");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AudioToOpusPage />}>
            <ToolHelp path="/audio-to-opus" />
        </ToolPageShell>
    );
}
