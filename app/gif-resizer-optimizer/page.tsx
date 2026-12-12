import { GifResizerOptimizerPage } from "@/components/tools/gif-resizer-optimizer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gif-resizer-optimizer");

export default function Page() {
    return <GifResizerOptimizerPage />;
}
