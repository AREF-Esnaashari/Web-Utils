import { RoasCalculatorPage } from "@/components/tools/roas-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("roas-calculator");

export default function Page() {
    return <RoasCalculatorPage />;
}
