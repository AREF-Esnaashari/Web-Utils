import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ctr-calculator");

export default function Page() {
    return <CatalogToolPage slug="ctr-calculator" />;
}
