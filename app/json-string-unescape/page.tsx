import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-string-unescape");

export default function Page() {
    return <CatalogToolPage slug="json-string-unescape" />;
}
