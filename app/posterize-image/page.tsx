import { PosterizeImagePage } from "@/components/tools/posterize-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("posterize-image");

export default function Page() {
    return <PosterizeImagePage />;
}
