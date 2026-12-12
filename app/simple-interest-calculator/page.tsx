import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("simple-interest-calculator");

export default function Page() {
    return <CatalogToolPage slug="simple-interest-calculator" />;
}
