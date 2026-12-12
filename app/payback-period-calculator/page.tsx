import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("payback-period-calculator");

export default function Page() {
    return <CatalogToolPage slug="payback-period-calculator" />;
}
