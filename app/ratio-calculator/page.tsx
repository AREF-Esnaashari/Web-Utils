import { RatioCalculatorPage } from "@/components/tools/ratio-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ratio-calculator");

export default function Page() {
    return <RatioCalculatorPage />;
}
