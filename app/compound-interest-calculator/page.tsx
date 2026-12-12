import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("compound-interest-calculator");

export default function Page() {
    return <CatalogToolPage slug="compound-interest-calculator" />;
}
