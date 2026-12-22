import { AudioJoinerPage } from "@/components/tools/audio-joiner";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-joiner");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AudioJoinerPage />}>
            <ToolHelp path="/audio-joiner" />
        </ToolPageShell>
    );
}
