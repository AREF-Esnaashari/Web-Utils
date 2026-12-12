import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-caption-to-image");

export default function Page() {
    return <CatalogToolPage slug="add-caption-to-image" />;
}
