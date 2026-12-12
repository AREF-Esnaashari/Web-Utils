import { NetWorthCalculatorPage } from "@/components/tools/net-worth-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("net-worth-calculator");

export default function Page() {
    return <NetWorthCalculatorPage />;
}
