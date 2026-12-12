import { ViewportUnitCalculatorPage } from "@/components/tools/viewport-unit-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("viewport-unit-calculator");

export default function Page() {
    return <ViewportUnitCalculatorPage />;
}
