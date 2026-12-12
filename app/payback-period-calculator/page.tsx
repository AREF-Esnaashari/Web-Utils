import { PaybackPeriodCalculatorPage } from "@/components/tools/payback-period-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("payback-period-calculator");

export default function Page() {
    return <PaybackPeriodCalculatorPage />;
}
