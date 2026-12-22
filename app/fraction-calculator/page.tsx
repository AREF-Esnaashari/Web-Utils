import { FractionCalculatorPage } from "@/components/tools/fraction-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("fraction-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FractionCalculatorPage />}>
            <ToolHelp path="/fraction-calculator" />
        </ToolPageShell>
    );
}
