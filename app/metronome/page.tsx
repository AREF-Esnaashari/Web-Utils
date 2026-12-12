import { MetronomePage } from "@/components/tools/metronome";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("metronome");

export default function Page() {
    return <MetronomePage />;
}
