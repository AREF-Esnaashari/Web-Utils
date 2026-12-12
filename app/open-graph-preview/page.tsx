import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("open-graph-preview");

export default function Page() {
    return <CatalogToolPage slug="open-graph-preview" />;
}
