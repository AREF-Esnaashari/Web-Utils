import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-image-rotate");

export default function Page() {
    return <CatalogToolPage slug="batch-image-rotate" />;
}
