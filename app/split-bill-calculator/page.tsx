import { SplitBillCalculatorPage } from "@/components/tools/split-bill-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("split-bill-calculator");

export default function Page() {
    return <SplitBillCalculatorPage />;
}
