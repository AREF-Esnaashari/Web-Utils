import { ImageComparePage } from "@/components/tools/image-compare";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-compare");

export default function Page() {
    return <ImageComparePage />;
}
