import { EdgeDetectionPage } from "@/components/tools/edge-detection";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("edge-detection");

export default function Page() {
    return <EdgeDetectionPage />;
}
