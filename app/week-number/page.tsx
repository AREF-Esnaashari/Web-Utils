import { WeekNumberPage } from "@/components/tools/week-number";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("week-number");

export default function Page() {
    return <WeekNumberPage />;
}
