import { ImageBorderFramePage } from "@/components/tools/image-border-frame";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-border-frame");

export default function Page() {
    return <ImageBorderFramePage />;
}
