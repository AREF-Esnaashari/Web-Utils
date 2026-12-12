import { DayOfWeekFinderPage } from "@/components/tools/day-of-week-finder";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("day-of-week-finder");

export default function Page() {
    return <DayOfWeekFinderPage />;
}
