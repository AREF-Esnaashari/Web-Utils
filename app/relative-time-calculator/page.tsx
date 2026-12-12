import { RelativeTimeCalculatorPage } from "@/components/tools/relative-time-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("relative-time-calculator");

export default function Page() {
    return <RelativeTimeCalculatorPage />;
}
