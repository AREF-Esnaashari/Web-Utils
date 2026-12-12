import { CropVideoPage } from "@/components/tools/crop-video";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("crop-video");

export default function Page() {
    return <CropVideoPage />;
}
