import { NpvIrrCalculatorPage } from "@/components/tools/npv-irr-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("npv-irr-calculator");

export default function Page() {
    return <NpvIrrCalculatorPage />;
}
