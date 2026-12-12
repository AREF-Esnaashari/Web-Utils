import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("zip-browser");

export default function Page() {
    return <CatalogToolPage slug="zip-browser" />;
}
