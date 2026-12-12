import { SpriteSheetGeneratorPage } from "@/components/tools/sprite-sheet-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sprite-sheet-generator");

export default function Page() {
    return <SpriteSheetGeneratorPage />;
}
