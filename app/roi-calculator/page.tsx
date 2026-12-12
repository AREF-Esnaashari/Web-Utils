import { RoiCalculatorPage } from "@/components/tools/roi-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("roi-calculator");

export default function Page() {
    return <RoiCalculatorPage />;
}
