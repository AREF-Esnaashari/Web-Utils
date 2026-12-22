import { TipCalculatorPage } from "@/components/tools/tip-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("tip-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TipCalculatorPage />}>
            <ToolHelp path="/tip-calculator" />
        </ToolPageShell>
    );
}
