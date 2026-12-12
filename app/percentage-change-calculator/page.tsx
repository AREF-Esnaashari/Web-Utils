import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("percentage-change-calculator");

export default function Page() {
    return <CatalogToolPage slug="percentage-change-calculator" />;
}
