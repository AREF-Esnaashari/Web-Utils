import { TimeCardCalculatorPage } from "@/components/tools/time-card-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("time-card-calculator");

export default function Page() {
    return <TimeCardCalculatorPage />;
}
