import { PercentileCalculatorPage } from "@/components/tools/percentile-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("percentile-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PercentileCalculatorPage />}>
            <ToolHelp path="/percentile-calculator" />
        </ToolPageShell>
    );
}
