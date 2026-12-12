import { GridSnapCalculatorPage } from "@/components/tools/grid-snap-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("grid-snap-calculator");

export default function Page() {
    return <GridSnapCalculatorPage />;
}
