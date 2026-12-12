import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("percentile-calculator");

export default function Page() {
    return <CatalogToolPage slug="percentile-calculator" />;
}
