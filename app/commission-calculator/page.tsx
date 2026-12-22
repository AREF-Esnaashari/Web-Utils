import { CommissionCalculatorPage } from "@/components/tools/commission-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("commission-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CommissionCalculatorPage />}>
            <ToolHelp path="/commission-calculator" />
        </ToolPageShell>
    );
}
