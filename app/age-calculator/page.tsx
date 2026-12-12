import { AgeCalculatorPage } from "@/components/tools/age-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("age-calculator");

export default function Page() {
    return <AgeCalculatorPage />;
}
