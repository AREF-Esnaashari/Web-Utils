import { CpcCalculatorPage } from "@/components/tools/cpc-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cpc-calculator");

export default function Page() {
    return <CpcCalculatorPage />;
}
