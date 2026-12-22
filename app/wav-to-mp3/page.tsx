import { WavToMp3Page } from "@/components/tools/wav-to-mp3";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("wav-to-mp3");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<WavToMp3Page />}>
            <ToolHelp path="/wav-to-mp3" />
        </ToolPageShell>
    );
}
