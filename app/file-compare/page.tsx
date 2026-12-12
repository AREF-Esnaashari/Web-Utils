import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("file-compare");

export default function Page() {
    return <CatalogToolPage slug="file-compare" />;
}
