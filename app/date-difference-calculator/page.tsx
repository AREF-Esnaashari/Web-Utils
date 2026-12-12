import { DateDifferenceCalculatorPage } from "@/components/tools/date-difference-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("date-difference-calculator");

export default function Page() {
    return <DateDifferenceCalculatorPage />;
}
