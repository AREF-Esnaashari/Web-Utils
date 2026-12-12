import { WebcamRecorderPage } from "@/components/tools/webcam-recorder";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("webcam-recorder");

export default function Page() {
    return <WebcamRecorderPage />;
}
