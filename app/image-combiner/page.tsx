import { ImageCombinerPage } from "@/components/tools/image-combiner";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-combiner");

export default function Page() {
    return <ImageCombinerPage />;
}
