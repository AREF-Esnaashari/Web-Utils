import { WorkingDaysCalculatorPage } from "@/components/tools/working-days-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("working-days-calculator");

export default function Page() {
    return <WorkingDaysCalculatorPage />;
}
