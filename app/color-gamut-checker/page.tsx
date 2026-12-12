import { ColorGamutCheckerPage } from "@/components/tools/color-gamut-checker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("color-gamut-checker");

export default function Page() {
    return <ColorGamutCheckerPage />;
}
