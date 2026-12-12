import { FrequencyCounterPage } from "@/components/tools/frequency-counter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("frequency-counter");

export default function Page() {
    return <FrequencyCounterPage />;
}
