import { PixelArtEffectPage } from "@/components/tools/pixel-art-effect";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pixel-art-effect");

export default function Page() {
    return <PixelArtEffectPage />;
}
