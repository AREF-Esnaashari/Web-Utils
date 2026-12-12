import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-image-to-pdf");

export default function Page() {
    return <CatalogToolPage slug="add-image-to-pdf" />;
}
