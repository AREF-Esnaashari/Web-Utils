import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("date-difference-calculator");

export default function Page() {
    return <CatalogToolPage slug="date-difference-calculator" />;
}
