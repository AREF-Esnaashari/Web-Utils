import { ImageCropperPage } from "@/components/tools/image-cropper";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-cropper");

export default function Page() {
    return <ImageCropperPage />;
}
