import { ProportionCalculatorPage } from "@/components/tools/proportion-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("proportion-calculator");

export default function Page() {
    return <ProportionCalculatorPage />;
}
