import { InflationCalculatorPage } from "@/components/tools/inflation-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("inflation-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<InflationCalculatorPage />}>
            <ToolHelp path="/inflation-calculator" />
        </ToolPageShell>
    );
}
