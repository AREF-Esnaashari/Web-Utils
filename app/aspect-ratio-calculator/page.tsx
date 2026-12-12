import { AspectRatioCalculatorPage } from "@/components/tools/aspect-ratio-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("aspect-ratio-calculator");

export default function Page() {
    return <AspectRatioCalculatorPage />;
}
