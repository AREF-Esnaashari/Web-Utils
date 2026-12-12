import { PaletteGeneratorPage } from "@/components/tools/palette-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("palette-generator");

export default function Page() {
    return <PaletteGeneratorPage />;
}
