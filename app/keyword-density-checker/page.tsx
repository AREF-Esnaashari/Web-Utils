import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("keyword-density-checker");

export default function Page() {
    return <CatalogToolPage slug="keyword-density-checker" />;
}
