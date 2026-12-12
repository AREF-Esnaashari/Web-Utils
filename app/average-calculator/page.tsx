import { AverageCalculatorPage } from "@/components/tools/average-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("average-calculator");

export default function Page() {
    return <AverageCalculatorPage />;
}
