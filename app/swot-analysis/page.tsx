import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("swot-analysis");

export default function Page() {
    return <CatalogToolPage slug="swot-analysis" />;
}
