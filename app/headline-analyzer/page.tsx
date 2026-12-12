import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("headline-analyzer");

export default function Page() {
    return <CatalogToolPage slug="headline-analyzer" />;
}
