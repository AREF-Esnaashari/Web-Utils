import { BreakEvenCalculatorPage } from "@/components/tools/break-even-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("break-even-calculator");

export default function Page() {
    return <BreakEvenCalculatorPage />;
}
