import { GridSnapCalculatorPage } from "@/components/tools/grid-snap-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("grid-snap-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GridSnapCalculatorPage />}>
            <ToolHelp path="/grid-snap-calculator" />
        </ToolPageShell>
    );
}
