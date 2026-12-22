import { ScientificCalculatorPage } from "@/components/tools/scientific-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("scientific-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ScientificCalculatorPage />}>
            <ToolHelp path="/scientific-calculator" />
        </ToolPageShell>
    );
}
