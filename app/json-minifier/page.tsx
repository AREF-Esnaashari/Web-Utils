import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-minifier");

export default function Page() {
    return <CatalogToolPage slug="json-minifier" />;
}
