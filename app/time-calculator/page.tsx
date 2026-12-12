import { TimeCalculatorPage } from "@/components/tools/time-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("time-calculator");

export default function Page() {
    return <TimeCalculatorPage />;
}
