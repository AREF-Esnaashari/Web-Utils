import { StandardDeviationCalculatorPage } from "@/components/tools/standard-deviation-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("standard-deviation-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<StandardDeviationCalculatorPage />}>
            <ToolHelp path="/standard-deviation-calculator" />
        </ToolPageShell>
    );
}
