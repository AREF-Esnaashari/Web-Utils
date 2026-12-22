import { ElectricityCostCalculatorPage } from "@/components/tools/electricity-cost-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("electricity-cost-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ElectricityCostCalculatorPage />}>
            <ToolHelp path="/electricity-cost-calculator" />
        </ToolPageShell>
    );
}
