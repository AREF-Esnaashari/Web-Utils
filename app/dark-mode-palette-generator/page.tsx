import { DarkModePaletteGeneratorPage } from "@/components/tools/dark-mode-palette-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dark-mode-palette-generator");

export default function Page() {
    return <DarkModePaletteGeneratorPage />;
}
