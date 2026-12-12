import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cagr-calculator");

export default function Page() {
    return <CatalogToolPage slug="cagr-calculator" />;
}
