import { ReadingTimeCalculatorPage } from "@/components/tools/reading-time-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("reading-time-calculator");

export default function Page() {
    return <ReadingTimeCalculatorPage />;
}
