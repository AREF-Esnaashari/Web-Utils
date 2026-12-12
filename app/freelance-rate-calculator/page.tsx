import { FreelanceRateCalculatorPage } from "@/components/tools/freelance-rate-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("freelance-rate-calculator");

export default function Page() {
    return <FreelanceRateCalculatorPage />;
}
