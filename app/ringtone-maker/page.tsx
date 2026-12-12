import { RingtoneMakerPage } from "@/components/tools/ringtone-maker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ringtone-maker");

export default function Page() {
    return <RingtoneMakerPage />;
}
