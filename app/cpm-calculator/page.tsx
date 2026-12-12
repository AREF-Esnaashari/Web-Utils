import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cpm-calculator");

export default function Page() {
    return <CatalogToolPage slug="cpm-calculator" />;
}
