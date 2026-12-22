import { ViewportUnitCalculatorPage } from "@/components/tools/viewport-unit-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("viewport-unit-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ViewportUnitCalculatorPage />}>
            <ToolHelp path="/viewport-unit-calculator" />
        </ToolPageShell>
    );
}
