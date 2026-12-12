import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-image-compressor");

export default function Page() {
    return <CatalogToolPage slug="batch-image-compressor" />;
}
