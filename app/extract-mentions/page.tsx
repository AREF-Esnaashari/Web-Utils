import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-mentions");

export default function Page() {
    return <CatalogToolPage slug="extract-mentions" />;
}
