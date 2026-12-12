import { CountdownTimerPage } from "@/components/tools/countdown-timer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("countdown-timer");

export default function Page() {
    return <CountdownTimerPage />;
}
