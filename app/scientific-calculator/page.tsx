import { ScientificCalculatorPage } from "@/components/tools/scientific-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("scientific-calculator");

export default function Page() {
    return <ScientificCalculatorPage />;
}
