import { BatchImageResizerPage } from "@/components/tools/batch-image-resizer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-image-resizer");

export default function Page() {
    return <BatchImageResizerPage />;
}
