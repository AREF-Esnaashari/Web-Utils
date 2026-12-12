import { NormalDistributionCalculatorPage } from "@/components/tools/normal-distribution-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("normal-distribution-calculator");

export default function Page() {
    return <NormalDistributionCalculatorPage />;
}
