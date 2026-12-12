import { VignetteEffectPage } from "@/components/tools/vignette-effect";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("vignette-effect");

export default function Page() {
    return <VignetteEffectPage />;
}
