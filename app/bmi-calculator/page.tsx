import { BmiCalculatorPage } from "@/components/tools/bmi-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bmi-calculator");

export default function Page() {
    return <BmiCalculatorPage />;
}
