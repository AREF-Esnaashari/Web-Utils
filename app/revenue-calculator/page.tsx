import { RevenueCalculatorPage } from "@/components/tools/revenue-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("revenue-calculator");

export default function Page() {
    return <RevenueCalculatorPage />;
}
