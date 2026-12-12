import { DueDateCalculatorPage } from "@/components/tools/due-date-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("due-date-calculator");

export default function Page() {
    return <DueDateCalculatorPage />;
}
