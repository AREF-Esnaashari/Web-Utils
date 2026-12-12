import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("common-ports-reference");

export default function Page() {
    return <CatalogToolPage slug="common-ports-reference" />;
}
