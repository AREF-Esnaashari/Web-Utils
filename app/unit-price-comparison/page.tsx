import { UnitPriceComparisonPage } from "@/components/tools/unit-price-comparison";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("unit-price-comparison");

export default function Page() {
    return <UnitPriceComparisonPage />;
}
