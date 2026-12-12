import { BatchImageTransformPage } from "@/components/tools/batch-image-transform";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-image-transform");

export default function Page() {
    return <BatchImageTransformPage />;
}
