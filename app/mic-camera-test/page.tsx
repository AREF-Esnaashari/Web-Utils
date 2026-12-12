import { MicCameraTestPage } from "@/components/tools/mic-camera-test";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mic-camera-test");

export default function Page() {
    return <MicCameraTestPage />;
}
