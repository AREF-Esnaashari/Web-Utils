import { CpmCalculatorPage } from "@/components/tools/cpm-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cpm-calculator");

export default function Page() {
    return <CpmCalculatorPage />;
}
