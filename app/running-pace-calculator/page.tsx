import { RunningPaceCalculatorPage } from "@/components/tools/running-pace-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("running-pace-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RunningPaceCalculatorPage />}>
            <ToolHelp path="/running-pace-calculator" />
        </ToolPageShell>
    );
}
