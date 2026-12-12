import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("serp-snippet-preview");

export default function Page() {
    return <CatalogToolPage slug="serp-snippet-preview" />;
}
