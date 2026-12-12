import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-file-rename");

export default function Page() {
    return <CatalogToolPage slug="batch-file-rename" />;
}
