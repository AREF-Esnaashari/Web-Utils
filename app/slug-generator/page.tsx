import { SlugGeneratorPage } from "@/components/tools/slug-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("slug-generator");

export default function Page() {
    return <SlugGeneratorPage />;
}
