import { SpeedDistanceTimePage } from "@/components/tools/speed-distance-time";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("speed-distance-time");

export default function Page() {
    return <SpeedDistanceTimePage />;
}
