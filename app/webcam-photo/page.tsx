import { WebcamPhotoPage } from "@/components/tools/webcam-photo";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("webcam-photo");

export default function Page() {
    return <WebcamPhotoPage />;
}
