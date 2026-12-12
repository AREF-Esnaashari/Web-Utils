import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("npv-irr-calculator");

export default function Page() {
    return <CatalogToolPage slug="npv-irr-calculator" />;
}
