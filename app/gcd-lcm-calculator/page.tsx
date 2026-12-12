import { GcdLcmCalculatorPage } from "@/components/tools/gcd-lcm-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gcd-lcm-calculator");

export default function Page() {
    return <GcdLcmCalculatorPage />;
}
