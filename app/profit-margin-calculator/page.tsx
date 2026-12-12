import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("profit-margin-calculator");

export default function Page() {
    return <CatalogToolPage slug="profit-margin-calculator" />;
}
