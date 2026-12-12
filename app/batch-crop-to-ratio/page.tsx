import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-crop-to-ratio");

export default function Page() {
    return <CatalogToolPage slug="batch-crop-to-ratio" />;
}
