import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("electricity-cost-calculator");

export default function Page() {
    return <CatalogToolPage slug="electricity-cost-calculator" />;
}
