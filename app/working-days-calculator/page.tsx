import { WorkingDaysCalculatorPage } from "@/components/tools/working-days-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("working-days-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<WorkingDaysCalculatorPage />}>
            <ToolHelp path="/working-days-calculator" />
        </ToolPageShell>
    );
}
