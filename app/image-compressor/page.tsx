import { ImageCompressorPage } from "@/components/tools/image-compressor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-compressor");

export default function Page() {
    return <ImageCompressorPage />;
}
