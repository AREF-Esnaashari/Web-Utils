import { MetronomePage } from "@/components/tools/metronome";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("metronome");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MetronomePage />}>
            <ToolHelp path="/metronome" />
        </ToolPageShell>
    );
}
