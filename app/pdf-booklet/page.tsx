import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-booklet");

export default function Page() {
    return <CatalogToolPage slug="pdf-booklet" />;
}
