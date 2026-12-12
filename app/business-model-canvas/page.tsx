import { BusinessModelCanvasPage } from "@/components/tools/business-model-canvas";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("business-model-canvas");

export default function Page() {
    return <BusinessModelCanvasPage />;
}
