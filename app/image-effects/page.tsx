import { ImageEffectsPage } from "@/components/tools/image-effects";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-effects");

export default function Page() {
    return <ImageEffectsPage />;
}
