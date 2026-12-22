import { MortgageCalculatorPage } from "@/components/tools/mortgage-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mortgage-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MortgageCalculatorPage />}>
            <ToolHelp path="/mortgage-calculator" />
        </ToolPageShell>
    );
}
