import { PaletteFromImagePage } from "@/components/tools/palette-from-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("palette-from-image");

export default function Page() {
    return <PaletteFromImagePage />;
}
