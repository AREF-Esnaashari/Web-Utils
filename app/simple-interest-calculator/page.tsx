import { SimpleInterestCalculatorPage } from "@/components/tools/simple-interest-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("simple-interest-calculator");

export default function Page() {
    return <SimpleInterestCalculatorPage />;
}
