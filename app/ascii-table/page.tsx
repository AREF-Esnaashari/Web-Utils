import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ascii-table");

export default function Page() {
    return <CatalogToolPage slug="ascii-table" />;
}
