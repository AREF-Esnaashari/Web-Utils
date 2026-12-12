import { ImageToTextPage } from "@/components/tools/image-to-text";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-to-text");

export default function Page() {
    return <ImageToTextPage />;
}
