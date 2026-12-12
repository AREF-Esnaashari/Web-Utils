import { RunningPaceCalculatorPage } from "@/components/tools/running-pace-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("running-pace-calculator");

export default function Page() {
    return <RunningPaceCalculatorPage />;
}
