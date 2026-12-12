import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-pdf-page-ranges");

export default function Page() {
    return <CatalogToolPage slug="remove-pdf-page-ranges" />;
}
