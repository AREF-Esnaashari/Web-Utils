import { DrumMachinePage } from "@/components/tools/drum-machine";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("drum-machine");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DrumMachinePage />}>
            <ToolHelp path="/drum-machine" />
        </ToolPageShell>
    );
}
