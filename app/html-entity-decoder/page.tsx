import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("html-entity-decoder");

export default function Page() {
    return <CatalogToolPage slug="html-entity-decoder" />;
}
