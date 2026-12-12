import { SplitImageInHalfPage } from "@/components/tools/split-image-in-half";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("split-image-in-half");

export default function Page() {
    return <SplitImageInHalfPage />;
}
