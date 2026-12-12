import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-metadata-viewer");

export default function Page() {
    return <CatalogToolPage slug="image-metadata-viewer" />;
}
