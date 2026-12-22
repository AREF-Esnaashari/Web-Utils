import { BigNumberCalculatorPage } from "@/components/tools/big-number-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("big-number-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BigNumberCalculatorPage />}>
            <ToolHelp path="/big-number-calculator" />
        </ToolPageShell>
    );
}
