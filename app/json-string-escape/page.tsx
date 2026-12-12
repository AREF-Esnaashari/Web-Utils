import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-string-escape");

export default function Page() {
    return <CatalogToolPage slug="json-string-escape" />;
}
