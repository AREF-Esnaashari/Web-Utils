import { ImageToAsciiPage } from "@/components/tools/image-to-ascii";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-to-ascii");

export default function Page() {
    return <ImageToAsciiPage />;
}
