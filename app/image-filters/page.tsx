import { ImageFiltersPage } from "@/components/tools/image-filters";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-filters");

export default function Page() {
    return <ImageFiltersPage />;
}
