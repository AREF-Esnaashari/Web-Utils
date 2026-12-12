import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("saas-metrics-calculator");

export default function Page() {
    return <CatalogToolPage slug="saas-metrics-calculator" />;
}
