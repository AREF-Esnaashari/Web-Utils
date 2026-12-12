import { ImageDpiChangerPage } from "@/components/tools/image-dpi-changer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-dpi-changer");

export default function Page() {
    return <ImageDpiChangerPage />;
}
