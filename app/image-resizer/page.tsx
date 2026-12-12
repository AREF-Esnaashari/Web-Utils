import { ImageResizerPage } from "@/components/tools/image-resizer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-resizer");

export default function Page() {
    return <ImageResizerPage />;
}
