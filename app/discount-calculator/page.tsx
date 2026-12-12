import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("discount-calculator");

export default function Page() {
    return <CatalogToolPage slug="discount-calculator" />;
}
