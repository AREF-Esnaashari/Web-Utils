import { MeetingCostCalculatorPage } from "@/components/tools/meeting-cost-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("meeting-cost-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MeetingCostCalculatorPage />}>
            <ToolHelp path="/meeting-cost-calculator" />
        </ToolPageShell>
    );
}
