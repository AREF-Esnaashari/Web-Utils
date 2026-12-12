import { BodyFatCalculatorPage } from "@/components/tools/body-fat-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("body-fat-calculator");

export default function Page() {
    return <BodyFatCalculatorPage />;
}
