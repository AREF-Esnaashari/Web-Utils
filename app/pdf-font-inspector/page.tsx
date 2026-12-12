import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-font-inspector");

export default function Page() {
    return <CatalogToolPage slug="pdf-font-inspector" />;
}
