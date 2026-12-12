import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json5-to-json");

export default function Page() {
    return <CatalogToolPage slug="json5-to-json" />;
}
