import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("weighted-average-calculator");

export default function Page() {
    return <CatalogToolPage slug="weighted-average-calculator" />;
}
