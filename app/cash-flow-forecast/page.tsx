import { CashFlowForecastPage } from "@/components/tools/cash-flow-forecast";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cash-flow-forecast");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CashFlowForecastPage />}>
            <ToolHelp path="/cash-flow-forecast" />
        </ToolPageShell>
    );
}
