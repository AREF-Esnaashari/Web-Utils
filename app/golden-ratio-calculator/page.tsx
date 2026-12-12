import { GoldenRatioCalculatorPage } from "@/components/tools/golden-ratio-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("golden-ratio-calculator");

export default function Page() {
    return <GoldenRatioCalculatorPage />;
}
