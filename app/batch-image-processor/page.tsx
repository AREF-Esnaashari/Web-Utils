import { BatchImageProcessorPage } from "@/components/tools/batch-image-processor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-image-processor");

export default function Page() {
    return <BatchImageProcessorPage />;
}
