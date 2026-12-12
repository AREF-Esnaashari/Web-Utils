import { InflationCalculatorPage } from "@/components/tools/inflation-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("inflation-calculator");

export default function Page() {
    return <InflationCalculatorPage />;
}
