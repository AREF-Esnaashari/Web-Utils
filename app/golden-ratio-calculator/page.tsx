import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("golden-ratio-calculator");

export default function Page() {
    return <CatalogToolPage slug="golden-ratio-calculator" />;
}
