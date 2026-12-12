import { MortgageCalculatorPage } from "@/components/tools/mortgage-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mortgage-calculator");

export default function Page() {
    return <MortgageCalculatorPage />;
}
