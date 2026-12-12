import { BatchImageRotatePage } from "@/components/tools/batch-image-rotate";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-image-rotate");

export default function Page() {
    return <BatchImageRotatePage />;
}
