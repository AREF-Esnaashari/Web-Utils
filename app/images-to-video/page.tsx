import { ImagesToVideoPage } from "@/components/tools/images-to-video";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("images-to-video");

export default function Page() {
    return <ImagesToVideoPage />;
}
