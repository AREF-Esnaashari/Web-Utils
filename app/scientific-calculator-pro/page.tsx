import { ScientificCalculatorProPage } from "@/components/tools/scientific-calculator-pro";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("scientific-calculator-pro");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ScientificCalculatorProPage />}>
            <ToolHelp path="/scientific-calculator-pro" />
        </ToolPageShell>
    );
}
