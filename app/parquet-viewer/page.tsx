import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("parquet-viewer");

export default function Page() {
    return <CatalogToolPage slug="parquet-viewer" />;
}
