import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-text-to-image");

export default function Page() {
    return <CatalogToolPage slug="add-text-to-image" />;
}
