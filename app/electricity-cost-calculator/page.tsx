import { ElectricityCostCalculatorPage } from "@/components/tools/electricity-cost-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("electricity-cost-calculator");

export default function Page() {
    return <ElectricityCostCalculatorPage />;
}
