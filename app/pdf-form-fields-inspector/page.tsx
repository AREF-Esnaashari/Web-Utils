import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-form-fields-inspector");

export default function Page() {
    return <CatalogToolPage slug="pdf-form-fields-inspector" />;
}
