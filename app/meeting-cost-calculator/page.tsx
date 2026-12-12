import { MeetingCostCalculatorPage } from "@/components/tools/meeting-cost-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("meeting-cost-calculator");

export default function Page() {
    return <MeetingCostCalculatorPage />;
}
