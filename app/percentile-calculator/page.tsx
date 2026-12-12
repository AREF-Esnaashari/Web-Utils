import { PercentileCalculatorPage } from "@/components/tools/percentile-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("percentile-calculator");

export default function Page() {
    return <PercentileCalculatorPage />;
}
