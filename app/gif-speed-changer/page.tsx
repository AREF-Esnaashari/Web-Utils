import { GifSpeedChangerPage } from "@/components/tools/gif-speed-changer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gif-speed-changer");

export default function Page() {
    return <GifSpeedChangerPage />;
}
