import { FrequencySweepPage } from "@/components/tools/frequency-sweep";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("frequency-sweep");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FrequencySweepPage />}>
            <ToolHelp path="/frequency-sweep" />
        </ToolPageShell>
    );
}
