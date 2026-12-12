import { ColorMixerPage } from "@/components/tools/color-mixer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("color-mixer");

export default function Page() {
    return <ColorMixerPage />;
}
