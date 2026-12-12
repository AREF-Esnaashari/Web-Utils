import { DepreciationCalculatorPage } from "@/components/tools/depreciation-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("depreciation-calculator");

export default function Page() {
    return <DepreciationCalculatorPage />;
}
