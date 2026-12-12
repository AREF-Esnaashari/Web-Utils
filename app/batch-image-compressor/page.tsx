import { BatchImageCompressorPage } from "@/components/tools/batch-image-compressor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-image-compressor");

export default function Page() {
    return <BatchImageCompressorPage />;
}
