import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("running-pace-calculator");

export default function Page() {
    return <CatalogToolPage slug="running-pace-calculator" />;
}
