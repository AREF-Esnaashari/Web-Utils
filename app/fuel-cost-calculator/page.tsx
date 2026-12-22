import { FuelCostCalculatorPage } from "@/components/tools/fuel-cost-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("fuel-cost-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FuelCostCalculatorPage />}>
            <ToolHelp path="/fuel-cost-calculator" />
        </ToolPageShell>
    );
}
