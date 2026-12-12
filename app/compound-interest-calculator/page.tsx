import { CompoundInterestCalculatorPage } from "@/components/tools/compound-interest-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("compound-interest-calculator");

export default function Page() {
    return <CompoundInterestCalculatorPage />;
}
