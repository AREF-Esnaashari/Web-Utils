import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-schema-generator");

export default function Page() {
    return <CatalogToolPage slug="json-schema-generator" />;
}
