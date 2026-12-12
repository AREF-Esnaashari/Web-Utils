import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("aspect-ratio-calculator");

export default function Page() {
    return <CatalogToolPage slug="aspect-ratio-calculator" />;
}
