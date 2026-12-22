import { CpcCalculatorPage } from "@/components/tools/cpc-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cpc-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CpcCalculatorPage />}>
            <ToolHelp path="/cpc-calculator" />
        </ToolPageShell>
    );
}
