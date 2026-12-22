import { IdealWeightCalculatorPage } from "@/components/tools/ideal-weight-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ideal-weight-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<IdealWeightCalculatorPage />}>
            <ToolHelp path="/ideal-weight-calculator" />
        </ToolPageShell>
    );
}
