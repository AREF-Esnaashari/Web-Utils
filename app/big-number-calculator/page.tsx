import { BigNumberCalculatorPage } from "@/components/tools/big-number-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("big-number-calculator");

export default function Page() {
    return <BigNumberCalculatorPage />;
}
