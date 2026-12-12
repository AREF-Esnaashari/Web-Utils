import { DurationCalculatorPage } from "@/components/tools/duration-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("duration-calculator");

export default function Page() {
    return <DurationCalculatorPage />;
}
