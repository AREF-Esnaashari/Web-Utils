import { PhotoCollageMakerPage } from "@/components/tools/photo-collage-maker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("photo-collage-maker");

export default function Page() {
    return <PhotoCollageMakerPage />;
}
