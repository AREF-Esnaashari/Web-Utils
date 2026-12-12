import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("standard-deviation-calculator");

export default function Page() {
    return <CatalogToolPage slug="standard-deviation-calculator" />;
}
