import { ThresholdImagePage } from "@/components/tools/threshold-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("threshold-image");

export default function Page() {
    return <ThresholdImagePage />;
}
