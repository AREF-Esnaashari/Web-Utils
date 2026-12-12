import { HalftoneEffectPage } from "@/components/tools/halftone-effect";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("halftone-effect");

export default function Page() {
    return <HalftoneEffectPage />;
}
