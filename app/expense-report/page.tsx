import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("expense-report");

export default function Page() {
    return <CatalogToolPage slug="expense-report" />;
}
