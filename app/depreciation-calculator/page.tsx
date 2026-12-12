import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("depreciation-calculator");

export default function Page() {
    return <CatalogToolPage slug="depreciation-calculator" />;
}
