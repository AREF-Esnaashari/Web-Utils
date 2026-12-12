import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-pdf-page-numbers");

export default function Page() {
    return <CatalogToolPage slug="add-pdf-page-numbers" />;
}
