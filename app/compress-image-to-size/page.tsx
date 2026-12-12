import { CompressImageToSizePage } from "@/components/tools/compress-image-to-size";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("compress-image-to-size");

export default function Page() {
    return <CompressImageToSizePage />;
}
