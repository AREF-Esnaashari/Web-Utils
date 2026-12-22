import { PercentageCalculatorPage } from "@/components/tools/percentage-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("percentage-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PercentageCalculatorPage />}>
            <ToolHelp path="/percentage-calculator" />
        </ToolPageShell>
    );
}
