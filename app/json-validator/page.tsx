import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-validator");

export default function Page() {
    return <CatalogToolPage slug="json-validator" />;
}
