import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("modulo-calculator");

export default function Page() {
    return <CatalogToolPage slug="modulo-calculator" />;
}
