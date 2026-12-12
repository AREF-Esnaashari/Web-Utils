import { StopwatchPage } from "@/components/tools/stopwatch";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("stopwatch");

export default function Page() {
    return <StopwatchPage />;
}
