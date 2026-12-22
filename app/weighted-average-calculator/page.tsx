import { WeightedAverageCalculatorPage } from "@/components/tools/weighted-average-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("weighted-average-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<WeightedAverageCalculatorPage />}>
            <ToolHelp path="/weighted-average-calculator" />
        </ToolPageShell>
    );
}
