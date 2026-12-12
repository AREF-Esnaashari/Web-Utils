import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-to-typescript");

export default function Page() {
    return <CatalogToolPage slug="json-to-typescript" />;
}
