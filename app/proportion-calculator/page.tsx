import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("proportion-calculator");

export default function Page() {
    return <CatalogToolPage slug="proportion-calculator" />;
}
