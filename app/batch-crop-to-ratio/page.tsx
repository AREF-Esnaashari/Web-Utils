import { BatchCropToRatioPage } from "@/components/tools/batch-crop-to-ratio";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-crop-to-ratio");

export default function Page() {
    return <BatchCropToRatioPage />;
}
