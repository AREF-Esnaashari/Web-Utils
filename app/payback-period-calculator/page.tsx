import { PaybackPeriodCalculatorPage } from "@/components/tools/payback-period-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("payback-period-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PaybackPeriodCalculatorPage />}>
            <ToolHelp path="/payback-period-calculator" />
        </ToolPageShell>
    );
}
