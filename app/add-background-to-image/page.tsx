import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-background-to-image");

export default function Page() {
    return <CatalogToolPage slug="add-background-to-image" />;
}
