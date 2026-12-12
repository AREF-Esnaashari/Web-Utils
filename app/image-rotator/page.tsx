import { ImageRotatorPage } from "@/components/tools/image-rotator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-rotator");

export default function Page() {
    return <ImageRotatorPage />;
}
