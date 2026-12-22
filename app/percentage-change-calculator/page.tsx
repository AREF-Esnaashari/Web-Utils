import { PercentageChangeCalculatorPage } from "@/components/tools/percentage-change-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("percentage-change-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PercentageChangeCalculatorPage />}>
            <ToolHelp path="/percentage-change-calculator" />
        </ToolPageShell>
    );
}
