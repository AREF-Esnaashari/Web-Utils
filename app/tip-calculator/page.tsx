import { TipCalculatorPage } from "@/components/tools/tip-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("tip-calculator");

export default function Page() {
    return <TipCalculatorPage />;
}
