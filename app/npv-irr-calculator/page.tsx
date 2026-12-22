import { NpvIrrCalculatorPage } from "@/components/tools/npv-irr-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("npv-irr-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<NpvIrrCalculatorPage />}>
            <ToolHelp path="/npv-irr-calculator" />
        </ToolPageShell>
    );
}
