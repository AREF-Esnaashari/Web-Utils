import { SplitBillCalculatorPage } from "@/components/tools/split-bill-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SplitBillCalculatorPage />}>
            <ToolHelp path="/split-bill-calculator" />
        </ToolPageShell>
    );
}
