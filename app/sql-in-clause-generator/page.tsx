import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sql-in-clause-generator");

export default function Page() {
    return <CatalogToolPage slug="sql-in-clause-generator" />;
}
