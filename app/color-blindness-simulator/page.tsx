import { ColorBlindnessSimulatorPage } from "@/components/tools/color-blindness-simulator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("color-blindness-simulator");

export default function Page() {
    return <ColorBlindnessSimulatorPage />;
}
