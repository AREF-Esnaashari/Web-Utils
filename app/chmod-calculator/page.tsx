import { ChmodCalculatorPage } from "@/components/tools/chmod-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("chmod-calculator");

export default function Page() {
    return <ChmodCalculatorPage />;
}
