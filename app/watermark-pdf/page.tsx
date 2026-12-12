import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("watermark-pdf");

export default function Page() {
    return <CatalogToolPage slug="watermark-pdf" />;
}
