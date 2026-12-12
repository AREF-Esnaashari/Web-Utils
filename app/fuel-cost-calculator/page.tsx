import { FuelCostCalculatorPage } from "@/components/tools/fuel-cost-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("fuel-cost-calculator");

export default function Page() {
    return <FuelCostCalculatorPage />;
}
