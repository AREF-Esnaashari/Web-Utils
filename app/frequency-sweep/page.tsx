import { FrequencySweepPage } from "@/components/tools/frequency-sweep";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("frequency-sweep");

export default function Page() {
    return <FrequencySweepPage />;
}
