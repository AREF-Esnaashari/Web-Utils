import { SavingsGoalCalculatorPage } from "@/components/tools/savings-goal-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("savings-goal-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SavingsGoalCalculatorPage />}>
            <ToolHelp path="/savings-goal-calculator" />
        </ToolPageShell>
    );
}
