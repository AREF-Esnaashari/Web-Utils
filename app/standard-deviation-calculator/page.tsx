import { StandardDeviationCalculatorPage } from "@/components/tools/standard-deviation-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("standard-deviation-calculator");

export default function Page() {
    return <StandardDeviationCalculatorPage />;
}
