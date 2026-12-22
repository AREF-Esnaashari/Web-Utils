import { CompoundInterestCalculatorPage } from "@/components/tools/compound-interest-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("compound-interest-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CompoundInterestCalculatorPage />}>
            <ToolHelp path="/compound-interest-calculator" />
        </ToolPageShell>
    );
}
