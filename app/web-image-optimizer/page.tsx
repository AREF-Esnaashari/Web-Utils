import { WebImageOptimizerPage } from "@/components/tools/web-image-optimizer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("web-image-optimizer");

export default function Page() {
    return <WebImageOptimizerPage />;
}
