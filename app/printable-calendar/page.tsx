import { PrintableCalendarPage } from "@/components/tools/printable-calendar";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("printable-calendar");

export default function Page() {
    return <PrintableCalendarPage />;
}
