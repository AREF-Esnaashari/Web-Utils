import { AverageCalculatorPage } from "@/components/tools/average-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("average-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AverageCalculatorPage />}>
            <ToolHelp path="/average-calculator" />
        </ToolPageShell>
    );
}
