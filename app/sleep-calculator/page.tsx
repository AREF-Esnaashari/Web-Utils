import { SleepCalculatorPage } from "@/components/tools/sleep-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sleep-calculator");

export default function Page() {
    return <SleepCalculatorPage />;
}
