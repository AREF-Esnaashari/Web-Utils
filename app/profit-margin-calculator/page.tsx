import { ProfitMarginCalculatorPage } from "@/components/tools/profit-margin-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("profit-margin-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ProfitMarginCalculatorPage />}>
            <ToolHelp path="/profit-margin-calculator" />
        </ToolPageShell>
    );
}
