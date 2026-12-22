import { RoundingCalculatorPage } from "@/components/tools/rounding-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rounding-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RoundingCalculatorPage />}>
            <ToolHelp path="/rounding-calculator" />
        </ToolPageShell>
    );
}
