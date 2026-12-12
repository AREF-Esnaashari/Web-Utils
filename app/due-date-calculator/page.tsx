import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("due-date-calculator");

export default function Page() {
    return <CatalogToolPage slug="due-date-calculator" />;
}
