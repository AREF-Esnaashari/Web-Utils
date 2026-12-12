import { MuteVideoPage } from "@/components/tools/mute-video";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mute-video");

export default function Page() {
    return <MuteVideoPage />;
}
