import { ImageColorBlindnessPreviewPage } from "@/components/tools/image-color-blindness-preview";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-color-blindness-preview");

export default function Page() {
    return <ImageColorBlindnessPreviewPage />;
}
