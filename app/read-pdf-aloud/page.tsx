import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("read-pdf-aloud");

export default function Page() {
    return <CatalogToolPage slug="read-pdf-aloud" />;
}
