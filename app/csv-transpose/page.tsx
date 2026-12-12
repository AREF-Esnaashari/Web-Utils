import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-transpose");

export default function Page() {
    return <CatalogToolPage slug="csv-transpose" />;
}
