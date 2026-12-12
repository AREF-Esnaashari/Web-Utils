import { Ipv6CalculatorPage } from "@/components/tools/ipv6-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ipv6-calculator");

export default function Page() {
    return <Ipv6CalculatorPage />;
}
