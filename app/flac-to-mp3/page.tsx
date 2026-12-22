import { FlacToMp3Page } from "@/components/tools/flac-to-mp3";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("flac-to-mp3");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FlacToMp3Page />}>
            <ToolHelp path="/flac-to-mp3" />
        </ToolPageShell>
    );
}
