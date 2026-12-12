import { PercentageChangeCalculatorPage } from "@/components/tools/percentage-change-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("percentage-change-calculator");

export default function Page() {
    return <PercentageChangeCalculatorPage />;
}
