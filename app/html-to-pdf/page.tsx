import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("html-to-pdf");

export default function Page() {
    return <CatalogToolPage slug="html-to-pdf" />;
}
