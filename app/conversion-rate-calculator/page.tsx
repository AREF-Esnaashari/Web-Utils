import { ConversionRateCalculatorPage } from "@/components/tools/conversion-rate-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("conversion-rate-calculator");

export default function Page() {
    return <ConversionRateCalculatorPage />;
}
