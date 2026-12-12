import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("viewport-unit-calculator");

export default function Page() {
    return <CatalogToolPage slug="viewport-unit-calculator" />;
}
