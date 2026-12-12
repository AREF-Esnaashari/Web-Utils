import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-logo-to-image");

export default function Page() {
    return <CatalogToolPage slug="add-logo-to-image" />;
}
