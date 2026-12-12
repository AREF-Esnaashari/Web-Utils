import { ProfitMarginCalculatorPage } from "@/components/tools/profit-margin-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("profit-margin-calculator");

export default function Page() {
    return <ProfitMarginCalculatorPage />;
}
