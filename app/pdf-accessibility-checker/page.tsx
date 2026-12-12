import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-accessibility-checker");

export default function Page() {
    return <CatalogToolPage slug="pdf-accessibility-checker" />;
}
