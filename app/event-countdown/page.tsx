import { EventCountdownPage } from "@/components/tools/event-countdown";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("event-countdown");

export default function Page() {
    return <EventCountdownPage />;
}
