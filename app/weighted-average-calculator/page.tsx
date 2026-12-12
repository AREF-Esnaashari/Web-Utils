import { WeightedAverageCalculatorPage } from "@/components/tools/weighted-average-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("weighted-average-calculator");

export default function Page() {
    return <WeightedAverageCalculatorPage />;
}
