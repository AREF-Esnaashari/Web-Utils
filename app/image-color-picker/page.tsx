import { ImageColorPickerPage } from "@/components/tools/image-color-picker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-color-picker");

export default function Page() {
    return <ImageColorPickerPage />;
}
