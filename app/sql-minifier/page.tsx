import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sql-minifier");

export default function Page() {
    return <CatalogToolPage slug="sql-minifier" />;
}
