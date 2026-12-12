import { HueShiftPage } from "@/components/tools/hue-shift";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("hue-shift");

export default function Page() {
    return <HueShiftPage />;
}
