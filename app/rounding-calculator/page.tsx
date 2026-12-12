import { RoundingCalculatorPage } from "@/components/tools/rounding-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rounding-calculator");

export default function Page() {
    return <RoundingCalculatorPage />;
}
