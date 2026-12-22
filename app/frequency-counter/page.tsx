import { FrequencyCounterPage } from "@/components/tools/frequency-counter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("frequency-counter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FrequencyCounterPage />}>
            <ToolHelp path="/frequency-counter" />
        </ToolPageShell>
    );
}
