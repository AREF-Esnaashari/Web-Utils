import { ProbabilityCalculatorPage } from "@/components/tools/probability-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("probability-calculator");

export default function Page() {
    return <ProbabilityCalculatorPage />;
}
