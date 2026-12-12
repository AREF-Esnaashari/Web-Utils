import { SlowedReverbMakerPage } from "@/components/tools/slowed-reverb-maker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("slowed-reverb-maker");

export default function Page() {
    return <SlowedReverbMakerPage />;
}
