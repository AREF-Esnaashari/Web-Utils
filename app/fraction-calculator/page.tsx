import { FractionCalculatorPage } from "@/components/tools/fraction-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("fraction-calculator");

export default function Page() {
    return <FractionCalculatorPage />;
}
