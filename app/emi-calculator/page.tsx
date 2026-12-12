import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("emi-calculator");

export default function Page() {
    return <CatalogToolPage slug="emi-calculator" />;
}
