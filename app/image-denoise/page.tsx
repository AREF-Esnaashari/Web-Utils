import { ImageDenoisePage } from "@/components/tools/image-denoise";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-denoise");

export default function Page() {
    return <ImageDenoisePage />;
}
