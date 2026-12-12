import { CagrCalculatorPage } from "@/components/tools/cagr-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cagr-calculator");

export default function Page() {
    return <CagrCalculatorPage />;
}
