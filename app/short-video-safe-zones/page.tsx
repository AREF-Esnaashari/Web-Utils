import { ShortVideoSafeZonesPage } from "@/components/tools/short-video-safe-zones";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("short-video-safe-zones");

export default function Page() {
    return <ShortVideoSafeZonesPage />;
}
