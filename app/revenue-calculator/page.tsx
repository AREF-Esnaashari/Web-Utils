import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("revenue-calculator");

export default function Page() {
    return <CatalogToolPage slug="revenue-calculator" />;
}
