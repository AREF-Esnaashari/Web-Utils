import { NormalDistributionCalculatorPage } from "@/components/tools/normal-distribution-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("normal-distribution-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<NormalDistributionCalculatorPage />}>
            <ToolHelp path="/normal-distribution-calculator" />
        </ToolPageShell>
    );
}
