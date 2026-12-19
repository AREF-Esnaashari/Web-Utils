import { TapTempoPage } from "@/components/tools/tap-tempo";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TapTempoPage />}>
            <ToolHelp path="/tap-tempo" />
        </ToolPageShell>
    );
}
