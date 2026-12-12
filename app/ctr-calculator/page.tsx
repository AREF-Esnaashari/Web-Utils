import { CtrCalculatorPage } from "@/components/tools/ctr-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ctr-calculator");

export default function Page() {
    return <CtrCalculatorPage />;
}
