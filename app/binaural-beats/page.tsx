import { BinauralBeatsPage } from "@/components/tools/binaural-beats";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("binaural-beats");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BinauralBeatsPage />}>
            <ToolHelp path="/binaural-beats" />
        </ToolPageShell>
    );
}
