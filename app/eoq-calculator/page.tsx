import { EoqCalculatorPage } from "@/components/tools/eoq-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("eoq-calculator");

export default function Page() {
    return <EoqCalculatorPage />;
}
