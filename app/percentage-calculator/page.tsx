import { PercentageCalculatorPage } from "@/components/tools/percentage-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("percentage-calculator");

export default function Page() {
    return <PercentageCalculatorPage />;
}
