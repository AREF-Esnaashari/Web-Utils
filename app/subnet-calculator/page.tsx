import { SubnetCalculatorPage } from "@/components/tools/subnet-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("subnet-calculator");

export default function Page() {
    return <SubnetCalculatorPage />;
}
