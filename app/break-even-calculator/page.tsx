import { BreakEvenCalculatorPage } from "@/components/tools/break-even-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("break-even-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BreakEvenCalculatorPage />}>
            <ToolHelp path="/break-even-calculator" />
        </ToolPageShell>
    );
}
