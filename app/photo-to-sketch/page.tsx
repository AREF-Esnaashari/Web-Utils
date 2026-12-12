import { PhotoToSketchPage } from "@/components/tools/photo-to-sketch";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("photo-to-sketch");

export default function Page() {
    return <PhotoToSketchPage />;
}
