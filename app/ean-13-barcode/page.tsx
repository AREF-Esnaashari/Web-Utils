import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ean-13-barcode");

export default function Page() {
    return <CatalogToolPage slug="ean-13-barcode" />;
}
