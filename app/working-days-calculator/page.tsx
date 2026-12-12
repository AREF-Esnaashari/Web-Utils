import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("working-days-calculator");

export default function Page() {
    return <CatalogToolPage slug="working-days-calculator" />;
}
