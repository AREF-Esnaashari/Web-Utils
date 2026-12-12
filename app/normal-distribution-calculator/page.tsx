import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("normal-distribution-calculator");

export default function Page() {
    return <CatalogToolPage slug="normal-distribution-calculator" />;
}
