import { SavingsGoalCalculatorPage } from "@/components/tools/savings-goal-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("savings-goal-calculator");

export default function Page() {
    return <SavingsGoalCalculatorPage />;
}
