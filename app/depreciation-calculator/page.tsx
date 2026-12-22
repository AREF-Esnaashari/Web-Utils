import { DepreciationCalculatorPage } from "@/components/tools/depreciation-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("depreciation-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DepreciationCalculatorPage />}>
            <ToolHelp path="/depreciation-calculator" />
        </ToolPageShell>
    );
}
