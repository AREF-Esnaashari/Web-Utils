import { ProbabilityCalculatorPage } from "@/components/tools/probability-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("probability-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ProbabilityCalculatorPage />}>
            <ToolHelp path="/probability-calculator" />
        </ToolPageShell>
    );
}
