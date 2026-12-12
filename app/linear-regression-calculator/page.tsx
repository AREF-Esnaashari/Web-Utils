import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("linear-regression-calculator");

export default function Page() {
    return <CatalogToolPage slug="linear-regression-calculator" />;
}
