import { EmiCalculatorPage } from "@/components/tools/emi-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("emi-calculator");

export default function Page() {
    return <EmiCalculatorPage />;
}
