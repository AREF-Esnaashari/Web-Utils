import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("url-parser");

export default function Page() {
    return <CatalogToolPage slug="url-parser" />;
}
