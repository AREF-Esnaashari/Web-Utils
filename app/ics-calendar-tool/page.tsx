import { IcsCalendarToolPage } from "@/components/tools/ics-calendar-tool";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ics-calendar-tool");

export default function Page() {
    return <IcsCalendarToolPage />;
}
