import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-compare");

export default function Page() {
    return <CatalogToolPage slug="image-compare" />;
}
