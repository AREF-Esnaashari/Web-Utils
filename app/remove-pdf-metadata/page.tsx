import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-pdf-metadata");

export default function Page() {
    return <CatalogToolPage slug="remove-pdf-metadata" />;
}
