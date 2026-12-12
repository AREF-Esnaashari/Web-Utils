import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("conversion-rate-calculator");

export default function Page() {
    return <CatalogToolPage slug="conversion-rate-calculator" />;
}
