import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("resize-pdf-to-letter");

export default function Page() {
    return <CatalogToolPage slug="resize-pdf-to-letter" />;
}
